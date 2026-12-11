import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";
import { validateOrderItems } from "../../server/order-validation.mjs";

const maxBodyBytes = 16 * 1024;
const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
};

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), { status, headers: jsonHeaders });
}

export default async function handler(request) {
  if (request.method !== "POST") {
    return jsonResponse(405, { error: "Use POST to place an order." });
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return jsonResponse(415, { error: "Order data must be sent as JSON." });
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > maxBodyBytes) {
    return jsonResponse(413, { error: "Order data is too large." });
  }

  try {
    const bodyText = await request.text();
    if (new TextEncoder().encode(bodyText).length > maxBodyBytes) {
      return jsonResponse(413, { error: "Order data is too large." });
    }

    let body;
    try {
      body = JSON.parse(bodyText);
    } catch {
      return jsonResponse(400, { error: "Order data is not valid JSON." });
    }

    const items = validateOrderItems(body);
    const id = randomUUID();
    const order = {
      id,
      createdAt: new Date().toISOString(),
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      items,
    };

    const store = getStore("campus-food-orders");
    await store.setJSON(`orders/${id}`, order);
    return jsonResponse(201, { order });
  } catch (error) {
    if (error?.status === 400) {
      return jsonResponse(400, { error: error.message });
    }
    console.error("Could not save order to Netlify Blobs:", error);
    return jsonResponse(500, { error: "The order could not be saved. Please try again." });
  }
}

export const config = {
  path: "/api/orders",
};
