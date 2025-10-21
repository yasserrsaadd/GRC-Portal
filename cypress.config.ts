import { defineConfig } from "cypress";
import fs from "fs";

// Helper function to read a value from cypress.env.json
function getEnv(key: string): string {
  try {
    const data = fs.readFileSync("cypress.env.json", "utf-8");
    const env = JSON.parse(data);
    return env[key];
  } catch {
    console.warn("⚠️ Could not read cypress.env.json, using empty string");
    return "";
  }
}

export default defineConfig({
  component: {
    devServer: {
      framework: "next",
      bundler: "webpack",
    },
    supportFile: "cypress/support/component.ts",
    indexHtmlFile: "cypress/support/component-index.html",
    viewportWidth: 1280,
    viewportHeight: 720,
  },

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here if needed
      return config;
    },

    baseUrl: getEnv("stagingUrl"), // ← for staging
    // baseUrl: getEnv("localUrl"), // ← for localhost
  },
});
