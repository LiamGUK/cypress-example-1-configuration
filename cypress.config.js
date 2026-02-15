import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      // on() method allows Cypress to listen to specific events added to tests
      // task will have Cypress listen when the cy.task() is executed inside any test file
      on("task", {
        // Add an object of methods that you want to run outside of the browser - methods here are run in a node.js server instead
        seedDatabase(filename) {
          // Run Node.js code here
          // edit file here etc
          console.log(filename);
          return filename; // returned values can be accessed in tests by chaining a then() method with task() method call
        },
      });
    },
    // add the baseUrl inside e2e object in config file to set the host path where website is running. Will then be shared with every test file so in visit() method only need to add extra path of page wanting to test.
    baseUrl: "http://localhost:5173",
  },
  // defaultCommandTimeout = default time Cypress allows it to target a DOM element in test - default time is 4 seconds but can be changed to more or less if needed.
  defaultCommandTimeout: 4000,

  // pageLoadTimeout = time Cypress allows for a page to finish loading & for it to complete visit() method - default time is 1 minute
  pageLoadTimeout: 60000,

  // Time, in milliseconds, to wait for a task to finish executing during a cy.task() command
  taskTimeout: 60000,
});
