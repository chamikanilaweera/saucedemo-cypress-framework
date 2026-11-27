class InventoryPage {
  elements = {
    title: () => cy.get('[data-test="title"]'),
    items: () => cy.get('[data-test="inventory-item"]'),
    itemNames: () => cy.get('[data-test="inventory-item-name"]'),
    itemPrices: () => cy.get('[data-test="inventory-item-price"]'),
    sortDropdown: () => cy.get('[data-test="product-sort-container"]'),
    cartLink: () => cy.get('[data-test="shopping-cart-link"]'),
    cartBadge: () => cy.get('[data-test="shopping-cart-badge"]'),
    menuButton: () => cy.get("#react-burger-menu-btn"),
    logoutLink: () => cy.get('[data-test="logout-sidebar-link"]'),
    addToCartButton: (slug) => cy.get(`[data-test="add-to-cart-${slug}"]`),
    removeButton: (slug) => cy.get(`[data-test="remove-${slug}"]`),
  };

  addToCart(slug) {
    this.elements.addToCartButton(slug).click();
    return this;
  }

  removeFromCart(slug) {
    this.elements.removeButton(slug).click();
    return this;
  }

  sortBy(value) {
    // value: az | za | lohi | hilo
    this.elements.sortDropdown().select(value);
    return this;
  }

  openProduct(name) {
    this.elements.itemNames().contains(name).click();
    return this;
  }

  openCart() {
    this.elements.cartLink().click();
    return this;
  }

  logout() {
    this.elements.menuButton().click();
    this.elements.logoutLink().click();
    return this;
  }

  getNames() {
    return this.elements
      .itemNames()
      .then(($els) => [...$els].map((el) => el.innerText.trim()));
  }

  getPrices() {
    return this.elements
      .itemPrices()
      .then(($els) => [...$els].map((el) => parseFloat(el.innerText.replace("$", ""))));
  }
}

export default new InventoryPage();
