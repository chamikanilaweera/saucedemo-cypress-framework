import InventoryPage from "../pages/InventoryPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";

describe("Product details", () => {
  beforeEach(() => {
    cy.fixture("products").as("products");
    cy.loginAs();
  });

  it("opens the product page with the correct name and price", function () {
    const { name, price } = this.products.backpack;
    InventoryPage.openProduct(name);
    cy.url().should("include", "/inventory-item.html");
    ProductDetailsPage.elements.name().should("have.text", name);
    ProductDetailsPage.elements.price().should("have.text", `$${price}`);
    ProductDetailsPage.elements.description().should("not.be.empty");
  });

  it("adds a product to the cart from the details page", function () {
    InventoryPage.openProduct(this.products.bikeLight.name);
    ProductDetailsPage.addToCart();
    ProductDetailsPage.elements.cartBadge().should("have.text", "1");
    ProductDetailsPage.elements.removeButton().should("be.visible");
  });

  it("removes a product from the details page", function () {
    InventoryPage.openProduct(this.products.bikeLight.name);
    ProductDetailsPage.addToCart().remove();
    ProductDetailsPage.elements.cartBadge().should("not.exist");
  });

  it("navigates back to the product list", function () {
    InventoryPage.openProduct(this.products.boltTShirt.name);
    ProductDetailsPage.backToProducts();
    cy.url().should("include", "/inventory.html");
  });
});
