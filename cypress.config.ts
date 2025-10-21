import { defineConfig } from "cypress";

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
      // implement node event listeners here

    },

      baseUrl: "https://staging.portal.sustaingrc.com", //Staging server URL
      // baseUrl: "http://localhost:3000/", // local dev server URL

  },
});
