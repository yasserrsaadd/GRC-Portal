import { defineConfig } from "cypress";
import dotenv from "dotenv";

if (!process.env.CI) {
  dotenv.config();
}

function getEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    console.warn(`⚠️ Warning: ${key} is not set. Make sure it's defined in .env or Bitbucket environment variables.`);
  }
  return value || "";
}

export default defineConfig({
  e2e: {
    // baseUrl: getEnv("LOCAL_URL"),
    baseUrl: getEnv("STAGING_URL"),
    env: {
      E2E_EMAIL: getEnv("E2E_EMAIL"),
      E2E_PASSWORD: getEnv("E2E_PASSWORD"),
    },
    setupNodeEvents(on, config) {
      return config;
    },
  },
  viewportWidth: 1280,
  viewportHeight: 720,
});
