import InventoryPage from "../pages/InventoryPage";
import CartPage from "../pages/CartPage";

describe("Cart", () => {
  beforeEach(() => {
    cy.fixture("products").as("products");
    cy.loginAs();
  });

  it("shows the items that were added", function () {
    InventoryPage.addToCart(this.products.backpack.slug).addToCart(this.products.bikeLight.slug);
    InventoryPage.openCart();
    cy.url().should("include", "/cart.html");
    CartPage.elements.items().should("have.length", 2);
    CartPage.elements.itemNames().should("contain.text", this.products.backpack.name);
    CartPage.elements.itemNames().should("contain.text", this.products.bikeLight.name);
  });

  it("removes an item from the cart", function () {
    InventoryPage.addToCart(this.products.backpack.slug).addToCart(this.products.bikeLight.slug);
    InventoryPage.openCart();
    CartPage.remove(this.products.backpack.slug);
    CartPage.elements.items().should("have.length", 1);
    CartPage.elements.itemNames().should("not.contain.text", this.products.backpack.name);
  });

  it("returns to the inventory via Continue Shopping", () => {
    InventoryPage.openCart();
    CartPage.continueShopping();
    cy.url().should("include", "/inventory.html");
  });

  it("proceeds to checkout", function () {
    InventoryPage.addToCart(this.products.backpack.slug).openCart();
    CartPage.checkout();
    cy.url().should("include", "/checkout-step-one.html");
  });
});
