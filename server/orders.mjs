import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { OrderValidationError, validateOrderItems } from "./order-validation.mjs";

const maxBodyBytes = 16 * 1024;
const databasePath = resolve(
  process.env.ORDERS_DB_PATH || fileURLToPath(new URL("../data/orders.sqlite", import.meta.url)),
);
mkdirSync(dirname(databasePath), { recursive: true });

const database = new DatabaseSync(databasePath);
database.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    total INTEGER NOT NULL CHECK (total > 0),
    item_count INTEGER NOT NULL CHECK (item_count > 0)
  );
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY,
    order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    unit_price INTEGER NOT NULL CHECK (unit_price > 0),
    quantity INTEGER NOT NULL CHECK (quantity > 0)
  );
`);

const insertOrder = database.prepare(
  "INSERT INTO orders (id, created_at, total, item_count) VALUES (?, ?, ?, ?)",
);
const insertOrderItem = database.prepare(
  "INSERT INTO order_items (order_id, name, unit_price, quantity) VALUES (?, ?, ?, ?)",
);

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  if (!request.headers["content-type"]?.toLowerCase().startsWith("application/json")) {
    throw new RequestError(415, "Order data must be sent as JSON.");
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBodyBytes) {
      throw new RequestError(413, "Order data is too large.");
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new RequestError(400, "Order data is not valid JSON.");
  }
}

function saveOrder(items) {
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  database.exec("BEGIN IMMEDIATE");
  try {
    insertOrder.run(id, createdAt, total, itemCount);
    for (const item of items) {
      insertOrderItem.run(id, item.name, item.price, item.quantity);
    }
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }

  return { id, createdAt, total, itemCount, items };
}

export function ordersApiMiddleware() {
  return async (request, response, next) => {
    let pathname;
    try {
      pathname = new URL(request.url, "http://localhost").pathname;
    } catch {
      sendJson(response, 400, { error: "Invalid request URL." });
      return;
    }

    if (!pathname.startsWith("/api/")) {
      next();
      return;
    }
    if (pathname !== "/api/orders") {
      sendJson(response, 404, { error: "API endpoint not found." });
      return;
    }
    if (request.method !== "POST") {
      response.setHeader("allow", "POST");
      sendJson(response, 405, { error: "Use POST to place an order." });
      return;
    }

    try {
      const body = await readJsonBody(request);
      const items = validateOrderItems(body);
      const order = saveOrder(items);
      sendJson(response, 201, { order });
    } catch (error) {
      if (error instanceof RequestError || error instanceof OrderValidationError) {
        sendJson(response, error.status, { error: error.message });
        return;
      }
      console.error("Could not save order:", error);
      sendJson(response, 500, { error: "The order could not be saved. Please try again." });
    }
  };
}
