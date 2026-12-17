import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import blinkoPlugin from "vite-plugin-blinko";

/**
 * Vite configuration for the Daily Trace Entry Blinko plugin.
 * Uses the same plugin stack as the official blinko-plugin-template.
 */
export default defineConfig(() => ({
  plugins: [
    preact(),
    ...blinkoPlugin()
  ]
}));
