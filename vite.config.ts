import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import Sitemap from "vite-plugin-sitemap";

import { tools } from "./src/data/tools";

const staticRoutes = [
  "/",
  "/about",
  "/contact",
  "/faq",
  "/how-it-works",
  "/privacy",
  "/terms",
];

const toolRoutes = tools.map((tool) => tool.slug);

const routes = [
  ...staticRoutes,
  ...toolRoutes,
];

export default defineConfig({
  plugins: [
    react(),

    Sitemap({
      hostname: "https://ocr-mint.vercel.app",
      dynamicRoutes: routes,
    }),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});