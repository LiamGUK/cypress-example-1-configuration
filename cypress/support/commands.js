// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// for adding new commands need to give command a name that doesn't already exist - submitForm is fine to use here.
Cypress.Commands.add("submitForm", () => {
  // Cypress will use custom command and execute function when used in tests - this case will target a button in a form with type attribute of submit and then click it.
  cy.get('form button[type="submit"]').click();

  // in test files now only need to add:
  //        - cy.submitForm()
  // Cypress will then execute what is inside this function
});

/**
  Should only use custom commands for specific cases or situations that are repeated quite a lot as can save time not having to re-type same logic but if over used can make test files un-readable in some instances.
*/

/**
  CUSTOM QUERIES
*/

// custom queries can simplify repeated queries in tests by creating a query that returns method used on cy object
Cypress.Commands.addQuery("getById", (id) => {
  // now() method is required in this custom query as returned query needs to be executed immediately rather than queued like all Cypress commands
  // pass in name of cypress command wanting to use - this case get()
  const getFn = cy.now("get", `[data-cy="${id}"]`);
  // custom queries return a function that returns a cypress query that can be used in tests
  return () => {
    // Call stored function from now() method to execute it in custom command query
    const element = getFn();
    // Custom query will now return result of executed query of targeting an element with a data-cy attribute
    return element;
    // will return cy.get(`[data-cy="${id}"]`);
  };
});
