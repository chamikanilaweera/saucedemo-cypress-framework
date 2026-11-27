import LoginPage from "../pages/LoginPage";
import InventoryPage from "../pages/InventoryPage";

describe("Login", () => {
  beforeEach(() => {
    cy.fixture("users").as("users");
    LoginPage.visit();
  });

  it("logs in with valid credentials", function () {
    LoginPage.login(this.users.standard.username, this.users.standard.password);
    cy.url().should("include", "/inventory.html");
    InventoryPage.elements.title().should("have.text", "Products");
  });

  it("shows an error for a locked out user", function () {
    LoginPage.login(this.users.locked.username, this.users.locked.password);
    LoginPage.elements
      .errorMessage()
      .should("be.visible")
      .and("contain.text", "Sorry, this user has been locked out");
  });

  it("shows an error for an invalid password", function () {
    LoginPage.login(this.users.invalidPassword.username, this.users.invalidPassword.password);
    LoginPage.elements
      .errorMessage()
      .should("contain.text", "Username and password do not match");
  });

  it("requires a username", () => {
    LoginPage.login("", "secret_sauce");
    LoginPage.elements.errorMessage().should("contain.text", "Username is required");
  });

  it("requires a password", () => {
    LoginPage.login("standard_user", "");
    LoginPage.elements.errorMessage().should("contain.text", "Password is required");
  });

  it("logs out successfully", function () {
    LoginPage.login(this.users.standard.username, this.users.standard.password);
    InventoryPage.logout();
    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
    LoginPage.elements.loginButton().should("be.visible");
  });

  it("blocks direct access to inventory without logging in", () => {
    cy.visit("/inventory.html", { failOnStatusCode: false });
    LoginPage.elements
      .errorMessage()
      .should("contain.text", "You can only access '/inventory.html' when you are logged in");
  });
});
