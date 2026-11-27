class CheckoutCompletePage {
  elements = {
    title: () => cy.get('[data-test="title"]'),
    header: () => cy.get('[data-test="complete-header"]'),
    text: () => cy.get('[data-test="complete-text"]'),
    image: () => cy.get('[data-test="pony-express"]'),
    backHomeButton: () => cy.get('[data-test="back-to-products"]'),
  };

  backHome() {
    this.elements.backHomeButton().click();
    return this;
  }
}

export default new CheckoutCompletePage();
