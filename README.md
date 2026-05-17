# Cypress E2E Testing Project
## Course: CSE482 - Software Testing | Spring 2026

## Project Overview
This project contains End-to-End (E2E) tests written using the Cypress framework
for the SauceDemo web application (https://www.saucedemo.com).

---

## Prerequisites
Make sure you have the following installed:
- Node.js (v18 or higher)
- npm (v9 or higher)
- Google Chrome browser

---

## Installation
1. Clone or download this project
2. Open terminal in the project folder
3. Run the following command to install dependencies:
npm install

---

## How to Run Tests

### Option 1: Open Cypress GUI (Recommended)
npx cypress open
Then:
- Select E2E Testing
- Select Chrome browser
- Click any spec file to run it

### Option 2: Run All Tests in Terminal
npx cypress run

---

## Project Structure
cypress-project/
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js        # Task 1 - Login Tests
│   │   ├── navigation.cy.js   # Task 1 - Navigation & Form Tests
│   │   └── task2.cy.js        # Task 2 - Assertions, Aliases & Custom Commands
│   └── support/
│       └── commands.js        # Custom Cypress Commands
├── cypress.config.js
├── package.json
└── README.md

---

## Test Cases Summary

### Task 1 - UI Test Suite (login.cy.js)
- Login Test 1: Valid login should go to dashboard
- Login Test 2: Wrong password should show error
- Login Test 3: Empty fields should show validation message

### Task 1 - Navigation & Form Tests (navigation.cy.js)
- Navigation Test 1: About link should open correct page
- Navigation Test 2: Products and cart page should have correct headings
- Form Test 1: Checkout form should proceed successfully

### Task 2 - Assertions, Aliases & Custom Commands (task2.cy.js)
- Assertion 1: Products title should be visible (be.visible)
- Assertion 2: Products title should have correct text (have.text)
- Assertion 3: Login button should have correct type attribute (have.attr)
- Negative Assertion: Error message should not exist on successful login
- Alias Practice: Save cart button as alias and click it

---

## Task 2 - Difficulty
One thing I found difficult was understanding how aliases work in Cypress.
Initially I was confused about when to use cy.get() versus cy.get('@alias').
I solved this by understanding that .as() saves a reference to an element,
and @aliasName retrieves it later without querying the DOM again.
This makes tests cleaner and avoids repeating the same selector multiple times.

---

## Custom Commands
A custom login() command was created in cypress/support/commands.js.
Instead of repeating login steps in every test, cy.login() handles it in one line.
