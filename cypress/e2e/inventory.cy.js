import InventoryPage from "../pages/InventoryPage";

describe("Inventory", () => {
  beforeEach(() => {
    cy.fixture("products").as("products");
    cy.loginAs();
  });

  it("displays 6 products", () => {
    InventoryPage.elements.items().should("have.length", 6);
  });

  it("sorts by name A to Z", () => {
    InventoryPage.sortBy("az");
    InventoryPage.getNames().then((names) => {
      expect(names).to.deep.equal([...names].sort());
    });
  });

  it("sorts by name Z to A", () => {
    InventoryPage.sortBy("za");
    InventoryPage.getNames().then((names) => {
      expect(names).to.deep.equal([...names].sort().reverse());
    });
  });

  it("sorts by price low to high", () => {
    InventoryPage.sortBy("lohi");
    InventoryPage.getPrices().then((prices) => {
      expect(prices).to.deep.equal([...prices].sort((a, b) => a - b));
    });
  });

  it("sorts by price high to low", () => {
    InventoryPage.sortBy("hilo");
    InventoryPage.getPrices().then((prices) => {
      expect(prices).to.deep.equal([...prices].sort((a, b) => b - a));
    });
  });

  it("adds and removes an item, updating the cart badge", function () {
    const { slug } = this.products.backpack;
    InventoryPage.addToCart(slug);
    InventoryPage.elements.cartBadge().should("have.text", "1");
    InventoryPage.removeFromCart(slug);
    InventoryPage.elements.cartBadge().should("not.exist");
  });

  it("adds multiple items to the cart", function () {
    InventoryPage.addToCart(this.products.backpack.slug).addToCart(this.products.bikeLight.slug);
    InventoryPage.elements.cartBadge().should("have.text", "2");
  });
});
