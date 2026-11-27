import InventoryPage from "../pages/InventoryPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import CheckoutCompletePage from "../pages/CheckoutCompletePage";

describe("End-to-end purchase flow", () => {
  beforeEach(() => {
    cy.fixture("products").as("products");
    cy.loginAs();
  });

  it("completes a purchase with multiple items", function () {
    const { backpack, bikeLight } = this.products;

    InventoryPage.addToCart(backpack.slug).addToCart(bikeLight.slug);
    InventoryPage.elements.cartBadge().should("have.text", "2");
    InventoryPage.openCart();

    CartPage.elements.items().should("have.length", 2);
    CartPage.checkout();

    CheckoutPage.fillInformation({ firstName: "Chamika", lastName: "Perera", postalCode: "10100" }).continue();

    CheckoutPage.elements
      .subtotalLabel()
      .should("contain.text", (backpack.price + bikeLight.price).toFixed(2));
    CheckoutPage.finish();

    cy.url().should("include", "/checkout-complete.html");
    CheckoutCompletePage.elements.header().should("have.text", "Thank you for your order!");
    CheckoutCompletePage.elements.image().should("be.visible");

    CheckoutCompletePage.backHome();
    cy.url().should("include", "/inventory.html");
    InventoryPage.elements.cartBadge().should("not.exist");
  });
});
