/// <reference types="Cypress" />

// Can set Cypress configurations to either the test suites or individual tests by passing a 2nd argument as an object with configurations inside
// Configurations would only apply to tests in this file instead rather than reading and using configurations set in the global config.js file
describe("contact form", { defaultCommandTimeout: 8000 }, () => {
  before(() => {
    // Runs only ONCE before all tests
  });

  // beforeEach hook will execute before every individual test inside test suite
  beforeEach(() => {
    // Can add the visit method inside beforeEach and will execute before every test. No longer need to add visit() in every test

    // Setting baseUrl in config.js file now only need to include extra path of page wanting to test.
    cy.visit("/about"); // http://localhost:5173/about
  });

  afterEach(() => {
    // Runs after every test has finished
  });

  after(() => {
    // Runs once at the end after all tests have been executed
  });

  // Can add configuration object as 2nd argument for test and would only apply to the individual test
  // setting browser with firefox would enforce test to be run in an emulation of firefox browser.
  it("should submit the form", { browser: "firefox" }, () => {
    // to run tasks to run on node.js server pass in name of method specified in config.js file under on() events - Cypress will then execute the method on the server.
    // can pass in 2nd argument which will be given to method parameter
    cy.task("seedDatabase", "filename").then((returnValue) => {
      // returned value from task method will be accessible here.
    });

    // cy.visit("http://localhost:5173/about");

    // cy.visit("/about"); // http://localhost:5173/about
    cy.get('[data-cy="contact-input-message"]').type("Hello world!");
    cy.get('[data-cy="contact-input-name"]').type("John Doe");
    cy.get('[data-cy="contact-btn-submit"]').then((el) => {
      expect(el.attr("disabled")).to.be.undefined;
      expect(el.text()).to.eq("Send Message");
    });
    cy.screenshot();
    // cy.get('[data-cy="contact-input-email"]').type("test@example.com{enter}");

    // CUSTOM COMMANDS...
    // cy.get('form button[type="submit"]').click();
    // to use a custom command added to support/commands.js simply add command name with cy object and call it - cypress will then complete logic added to custom command.
    cy.submitForm();

    cy.screenshot();
    cy.get('[data-cy="contact-btn-submit"]').as("submitBtn");
    // cy.get('@submitBtn').click();
    cy.get("@submitBtn").contains("Sending...");
    cy.get("@submitBtn").should("have.attr", "disabled");
  });

  it("should run test with custom query", () => {
    // To use custom query in test simply add name of query with cy and pass in any arguments for params if it needs any.
    cy.getById("contact-input-message").type("Test with custom query");
    cy.getById("contact-input-name").type("John Doe");
    cy.getById("contact-btn-submit").then((el) => {
      expect(el.attr("disabled")).to.be.undefined;
      expect(el.text()).to.eq("Send Message");
    });

    /**
      Above is same as adding:
      cy.get('[data-cy="contact-input-message"]').type("Test with custom query");
      cy.get('[data-cy="contact-input-name"]').type("John Doe");
      cy.get('[data-cy="contact-btn-submit"]').then((el) => {
        expect(el.attr("disabled")).to.be.undefined;
        expect(el.text()).to.eq("Send Message");
      });
    */
  });

  it("should validate the form input", () => {
    // cy.visit("/about"); - now used in beforeEach hook

    // cy.get('[data-cy="contact-btn-submit"]').click();
    // Can now use custom command as will do the above action.
    cy.submitForm();

    cy.get('[data-cy="contact-btn-submit"]').then((el) => {
      expect(el).to.not.have.attr("disabled");
      expect(el.text()).to.not.equal("Sending...");
    });
    cy.get('[data-cy="contact-btn-submit"]').contains("Send Message");
    cy.get('[data-cy="contact-input-message"]').as("msgInput");
    cy.get("@msgInput").focus().blur();
    cy.get("@msgInput")
      .parent()
      .should((el) => {
        expect(el.attr("class")).not.to.be.undefined;
        expect(el.attr("class")).contains("invalid");
      });

    cy.get('[data-cy="contact-input-name"]').focus().blur();
    cy.get('[data-cy="contact-input-name"]')
      .parent()
      .should((el) => {
        expect(el.attr("class")).not.to.be.undefined;
        expect(el.attr("class")).contains("invalid");
      });

    cy.get('[data-cy="contact-input-email"]').focus().blur();
    cy.get('[data-cy="contact-input-email"]')
      .parent()
      .should((el) => {
        expect(el.attr("class")).not.to.be.undefined;
        expect(el.attr("class")).contains("invalid");
      });
  });
});
