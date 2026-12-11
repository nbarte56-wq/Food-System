import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { ordersApiMiddleware } from "./server/orders.mjs";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const distRoot = resolve(projectRoot, "dist");
const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
]);
const api = ordersApiMiddleware();

function sendNotFound(response) {
  response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
  response.end("Not found");
}

const server = createServer((request, response) => {
  if (request.url?.startsWith("/api/")) {
    api(request, response, () => sendNotFound(response));
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400);
    response.end("Invalid request URL");
    return;
  }

  const requestedPath = resolve(distRoot, `.${pathname}`);
  if (requestedPath !== distRoot && !requestedPath.startsWith(`${distRoot}${sep}`)) {
    sendNotFound(response);
    return;
  }

  let filePath = requestedPath;
  try {
    if (!statSync(filePath).isFile()) filePath = resolve(distRoot, "index.html");
  } catch {
    filePath = resolve(distRoot, "index.html");
  }

  response.setHeader("x-content-type-options", "nosniff");
  response.setHeader("content-type", contentTypes.get(extname(filePath)) || "application/octet-stream");
  createReadStream(filePath)
    .on("error", (error) => {
      console.error("Could not serve app file:", error);
      if (!response.headersSent) response.writeHead(500);
      response.end();
    })
    .pipe(response);
});

const port = Number(process.env.PORT || 4173);
server.listen(port, "0.0.0.0", () => {
  console.log(`CampusBites is running at http://localhost:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
