import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// defineConfig is a helper function to provide IDE autocompletion for Vite options
export default defineConfig({
  // Register the official React plugin for Vite to support JSX and Fast Refresh
  plugins: [react()],

  // Configure Vitest testing environment parameters
  test: {
    // Enable global test functions like 'describe', 'test', 'expect' without explicit imports
    globals: true,
    // Use jsdom to simulate a browser environment in Node for testing UI components
    environment: "jsdom",
    // Specify the file to run before each test file, used here to configure jest-dom matchers
    setupFiles: "./src/setupTests.js",
  },
});