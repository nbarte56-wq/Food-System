import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { ordersApiMiddleware } from "./server/orders.mjs";

function ordersApiPlugin() {
  return {
    name: "orders-api",
    configureServer(server) {
      server.middlewares.use(ordersApiMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(ordersApiMiddleware());
    },
  };
}

export default defineConfig({
  plugins: [react(), ordersApiPlugin()],
});
