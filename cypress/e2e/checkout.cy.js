import InventoryPage from "../pages/InventoryPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";

describe("Checkout validation & overview", () => {
  beforeEach(() => {
    cy.fixture("products").as("products");
    cy.loginAs();
    InventoryPage.addToCart("sauce-labs-backpack").openCart();
    CartPage.checkout();
  });

  it("requires first name", () => {
    CheckoutPage.fillInformation({ lastName: "Perera", postalCode: "10100" }).continue();
    CheckoutPage.elements.errorMessage().should("contain.text", "First Name is required");
  });

  it("requires last name", () => {
    CheckoutPage.fillInformation({ firstName: "Chamika", postalCode: "10100" }).continue();
    CheckoutPage.elements.errorMessage().should("contain.text", "Last Name is required");
  });

  it("requires postal code", () => {
    CheckoutPage.fillInformation({ firstName: "Chamika", lastName: "Perera" }).continue();
    CheckoutPage.elements.errorMessage().should("contain.text", "Postal Code is required");
  });

  it("cancel returns to the cart", () => {
    CheckoutPage.cancel();
    cy.url().should("include", "/cart.html");
  });

  it("calculates item total, tax and total correctly on the overview", function () {
    CheckoutPage.fillInformation({ firstName: "Chamika", lastName: "Perera", postalCode: "10100" }).continue();
    cy.url().should("include", "/checkout-step-two.html");
    CheckoutPage.elements.itemNames().should("contain.text", this.products.backpack.name);

    CheckoutPage.elements.subtotalLabel().then(($sub) => {
      const subtotal = CheckoutPage.parseAmount($sub);
      expect(subtotal).to.equal(this.products.backpack.price);
      CheckoutPage.elements.taxLabel().then(($tax) => {
        const tax = CheckoutPage.parseAmount($tax);
        CheckoutPage.elements.totalLabel().then(($total) => {
          expect(CheckoutPage.parseAmount($total)).to.be.closeTo(subtotal + tax, 0.01);
        });
      });
    });
  });
});
