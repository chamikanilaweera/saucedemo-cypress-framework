import LoginPage from "../pages/LoginPage";

Cypress.Commands.add("loginAs", (username = "standard_user", password = "secret_sauce") => {
  LoginPage.visit().login(username, password);
  cy.url().should("include", "/inventory.html");
});