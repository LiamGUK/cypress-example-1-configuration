/// <reference types="Cypress" />

describe("page navigation", () => {
  it("should navigate between pages", () => {
    // cy.visit('http://localhost:5173/');
    // Setting baseUrl in config.js file now only need to include extra path of page wanting to test.
    cy.visit("/");
    cy.get('[data-cy="header-about-link"]').click();
    cy.location("pathname").should("eq", "/about"); // /about => About page
    cy.go("back");
    cy.location("pathname").should("eq", "/"); // / => Home page
    cy.get('[data-cy="header-about-link"]').click();
    cy.get('[data-cy="header-home-link"]').click();
    cy.location("pathname").should("eq", "/"); // / => Home page
  });
});
