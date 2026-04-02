## Playwright-Exercise

This project contains automated UI tests written using Playwright with TypeScript, following the Page Object Model (POM) design pattern.

The goal of this project is to show test structure, maintainability, and scalability.

### Tech Stack
Playwright
TypeScript
Node.js (v18+)
Page Object Model (POM)

### Project Structure
```
playwright-exercise/
│
├── pages/          # Page Object classes
├── tests/          # Test files
├── fixtures/       # Custom Playwright fixtures
├── data/           # Test data
│
├── playwright.config.ts
├── package.json
├── .gitignore      # Git ignored files
└── README.md
```

### Setup
Clone the repository:
git clone <repository-url>
cd <project folder name>

Install dependencies:
npm install

Install Playwright browsers:
npx playwright install

### Run Tests
Run all tests:
npx playwright test

Run tests in Chromium only:
npx playwright test --project=chromium

Run tests in UI mode (debugging):
npx playwright test --ui

View HTML report:
npx playwright show-report

### Test Scenarios
1. Product Search
Navigate to Products page
Search for "Dress"
Verify results are displayed
Verify product titles contain "Dress"

2. Add to Cart
Add two products to the cart
Navigate to Cart page
Verify cart contains two items

3. Contact Form
Fill and submit contact form
Verify success message is displayed

### Design Decisions
Page Object Model (POM) used to separate test logic from UI interactions
BasePage introduced to reduce duplication
Selectors encapsulated inside page objects for maintainability
baseURL configured to avoid hardcoding URLs
Tests are independent and isolated

### Improvements
Add custom fixtures (test.extend) to reduce duplication
Implement retry strategy and better error handling
Screenshots are captured automatically on test failure

### Reporting
Test results are generated in:
playwright-report/   # Generated HTML test reports  
test-results/        # Screenshots from failed tests

### License
This project is for educational and testing purposes only.
