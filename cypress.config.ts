/*
import { defineConfig } from "cypress";
// import dotenv from "dotenv";
// dotenv.config(); // loads variables from .env

// ** You shouldn't use dotenv in Next.js projects. Next.js has built-in support for environment variables. **
// and you can define the variable in '.env.local' or '.env' file at the root of your project.
// and access it via process.env.VARIABLE_NAME

function getEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment variable ${key} is not set!`);
  }
  return value;
}

export default defineConfig({
  e2e: {
    baseUrl: getEnv("LOCAL_URL"), // For Local URL
    // baseUrl: getEnv("STAGING_URL"), // For Staging URL
    env: {
      E2E_EMAIL: getEnv("E2E_EMAIL"),
      E2E_PASSWORD: getEnv("E2E_PASSWORD")
    },
    setupNodeEvents(on, config) {
      // Add plugins or event listeners here if needed
      return config;
    },
  },
  viewportWidth: 1280,
  viewportHeight: 720,
});
*/