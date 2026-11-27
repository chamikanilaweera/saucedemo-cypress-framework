class ProductDetailsPage {
  elements = {
    name: () => cy.get('[data-test="inventory-item-name"]'),
    description: () => cy.get('[data-test="inventory-item-desc"]'),
    price: () => cy.get('[data-test="inventory-item-price"]'),
    addToCartButton: () => cy.get('[data-test="add-to-cart"]'),
    removeButton: () => cy.get('[data-test="remove"]'),
    backButton: () => cy.get('[data-test="back-to-products"]'),
    cartBadge: () => cy.get('[data-test="shopping-cart-badge"]'),
  };

  addToCart() {
    this.elements.addToCartButton().click();
    return this;
  }

  remove() {
    this.elements.removeButton().click();
    return this;
  }

  backToProducts() {
    this.elements.backButton().click();
    return this;
  }
}

export default new ProductDetailsPage();
