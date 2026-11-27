// Covers Step One (customer information) and Step Two (order overview)
class CheckoutPage {
  elements = {
    title: () => cy.get('[data-test="title"]'),
    firstName: () => cy.get('[data-test="firstName"]'),
    lastName: () => cy.get('[data-test="lastName"]'),
    postalCode: () => cy.get('[data-test="postalCode"]'),
    continueButton: () => cy.get('[data-test="continue"]'),
    cancelButton: () => cy.get('[data-test="cancel"]'),
    errorMessage: () => cy.get('[data-test="error"]'),
    // overview
    itemNames: () => cy.get('[data-test="inventory-item-name"]'),
    subtotalLabel: () => cy.get('[data-test="subtotal-label"]'),
    taxLabel: () => cy.get('[data-test="tax-label"]'),
    totalLabel: () => cy.get('[data-test="total-label"]'),
    finishButton: () => cy.get('[data-test="finish"]'),
  };

  fillInformation({ firstName, lastName, postalCode }) {
    if (firstName) this.elements.firstName().type(firstName);
    if (lastName) this.elements.lastName().type(lastName);
    if (postalCode) this.elements.postalCode().type(postalCode);
    return this;
  }

  continue() {
    this.elements.continueButton().click();
    return this;
  }

  cancel() {
    this.elements.cancelButton().click();
    return this;
  }

  finish() {
    this.elements.finishButton().click();
    return this;
  }

  // "Item total: $39.98" -> 39.98
  parseAmount($el) {
    return parseFloat($el.text().replace(/[^0-9.]/g, ""));
  }
}

export default new CheckoutPage();
