class CartPage {
  elements = {
    title: () => cy.get('[data-test="title"]'),
    items: () => cy.get('[data-test="inventory-item"]'),
    itemNames: () => cy.get('[data-test="inventory-item-name"]'),
    itemPrices: () => cy.get('[data-test="inventory-item-price"]'),
    continueShoppingButton: () => cy.get('[data-test="continue-shopping"]'),
    checkoutButton: () => cy.get('[data-test="checkout"]'),
    removeButton: (slug) => cy.get(`[data-test="remove-${slug}"]`),
  };

  visit() {
    cy.visit("/cart.html");
    return this;
  }

  remove(slug) {
    this.elements.removeButton(slug).click();
    return this;
  }

  continueShopping() {
    this.elements.continueShoppingButton().click();
    return this;
  }

  checkout() {
    this.elements.checkoutButton().click();
    return this;
  }
}

export default new CartPage();
