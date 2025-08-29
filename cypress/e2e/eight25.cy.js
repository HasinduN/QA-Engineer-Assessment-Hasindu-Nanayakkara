/// <reference types="cypress" />

describe("Eight25Media Website Tests", () => {

  it("Homepage Test - Title should contain 'eight25'", () => {
    cy.visit("https://www.eight25media.com/");
    cy.title().should("include", "eight25");
  });


  it("Navigation Test - Navigate to Work page", () => {
  cy.visit("https://www.eight25media.com/");

  // Hover over the parent menu
  cy.get("#mega-menu-item-42").trigger("mouseover");
  cy.wait(500);

  // Click Work
  cy.get("#mega-menu-item-42 > a").click();

  // Verify Work page
  cy.url().should("include", "/eight25-work");
  cy.contains("Our Work").should("be.visible");
});


  it("Form Interaction - Fill Contact Form", () => {
  cy.visit("https://www.eight25media.com/lets-talk/");

  // Fill out form fields
  cy.get('input[name="your-name"]').type("Test User");
  cy.get('input[name="your-email"]').type("testuser@example.com");
  cy.get('textarea[name="your-message"]').type("This is a test message");

  // Assertions
  cy.get('input[name="your-name"]').should("have.value", "Test User");
  cy.get('input[name="your-email"]').should("have.value", "testuser@example.com");
  cy.get('textarea[name="your-message"]').should("have.value", "This is a test message");
});


  it("Responsive Check - Mobile View", () => {
    cy.viewport(375, 667);
    cy.visit("https://www.eight25media.com/");

    // Check hamburger menu button
    cy.get(".navbar-toggler").should("be.visible");
  });

});
