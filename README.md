# SauceDemo Cypress Automation Framework

End-to-end UI test automation for [Sauce Demo](https://www.saucedemo.com) built with **Cypress** using the **Page Object Model (POM)** pattern.

## Highlights
- 6 page objects: Login, Inventory, Product Details, Cart, Checkout (info + overview), Checkout Complete
- 5 spec files covering login, inventory/sorting, product details, cart, checkout validation, and a full purchase flow
- `cy.session()` based custom `loginAs` command for fast, cached logins
- Fixtures for test data (users, products)
- Stable `data-test` selectors
- GitHub Actions CI pipeline with failure screenshots

## Tech Stack
Cypress 13 · JavaScript (ES6) · Node.js · GitHub Actions

## Project Structure
```
cypress/
  e2e/          # test specs
  fixtures/     # test data (users.json, products.json)
  pages/        # page objects
  support/      # custom commands
cypress.config.js
.github/workflows/cypress.yml
```

## Getting Started
```bash
git clone <your-repo-url>
cd saucedemo-cypress-framework
npm install
npm run cy:open      # interactive runner
npm run cy:run       # headless run
```

## Test Coverage
| Area | Scenarios |
|------|-----------|
| Login | valid login, locked-out user, invalid password, empty username/password, logout, protected route |
| Inventory | product count, sort A–Z / Z–A / price low–high / high–low, add/remove, cart badge |
| Product Details | correct name/price, add/remove from details page, back navigation |
| Cart | items listed, remove item, continue shopping, proceed to checkout |
| Checkout | required-field validation, cancel, subtotal/tax/total calculation |
| E2E | full purchase of multiple items through to order confirmation |
