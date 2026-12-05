import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Chrome on Windows opens 127.0.0.1. Dev resources are blocked unless this host is listed.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Menus and logins are per request. Cache Components would treat synchronous
  // node:sqlite as build-time data unless every query called connection().
  turbopack: {
    root: path.resolve("."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
