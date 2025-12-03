# Visual Test Flow Guide

## 🔄 Test Execution Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     Test Execution Flow                      │
└─────────────────────────────────────────────────────────────┘

1. TEST START
   │
   ├─► beforeEach Hook
   │   ├─ Navigate to registration page
   │   └─ Wait for page load
   │
   ├─► Test Execution
   │   ├─ Arrange: Prepare test data
   │   ├─ Act: Perform actions (fill form, click, etc.)
   │   └─ Assert: Verify results
   │
   ├─► afterEach Hook
   │   ├─ Check test status
   │   └─ Take screenshot if failed
   │
   └─► TEST END
```

## 📋 Test Scenarios Overview

```
Test Suite: User Registration Feature
├── Scenario 1: Successful Registration
│   ├── TC01: Valid required fields ✓
│   └── TC02: All fields with optional ✓
│
├── Scenario 2: Required Fields Validation
│   ├── TC03: Empty First Name ⚠
│   ├── TC04: Empty Username ⚠
│   └── TC05: Password mismatch ⚠
│
├── Scenario 3: Multiple Validations
│   └── TC06: Multiple empty fields ⚠
│
├── Scenario 4: Selector Types
│   └── TC07: Mixed XPath & CSS ✓
│
└── Additional Tests
    └── TC08: Empty form submission ⚠
```

## 🏗️ Architecture Diagram

```
┌──────────────────────────────────────────────────────────┐
│                    Test Architecture                      │
└──────────────────────────────────────────────────────────┘

                    registration.spec.ts
                           │
                           │ imports
                           ▼
                   pageFixtures.ts
                           │
                           │ extends
                           ▼
    ┌─────────────────────┴─────────────────────┐
    │                                            │
    ▼                                            ▼
RegistrationPage.ts                      Playwright Test
    │
    │ extends
    ▼
BasePage.ts
    │
    │ uses
    ▼
Playwright Page API
```

## 🎯 Page Object Model Structure

```
BasePage (Abstract)
├── Common Methods
│   ├── goto()
│   ├── fillInput()
│   ├── fillInputByXPath()
│   ├── click()
│   ├── clickByXPath()
│   ├── getText()
│   ├── isVisible()
│   └── waitForElement()
│
└── RegistrationPage (Concrete)
    ├── Locators
    │   ├── CSS Selectors
    │   │   ├── firstNameInput
    │   │   ├── lastNameInput
    │   │   ├── usernameInput
    │   │   └── registerButton
    │   │
    │   └── XPath Selectors
    │       ├── firstNameInputXPath
    │       ├── usernameInputXPath
    │       └── registerButtonXPath
    │
    └── Methods
        ├── navigateToRegistrationPage()
        ├── fillRequiredFields()
        ├── fillAllFields()
        ├── clickRegister()
        ├── getFieldErrorMessage()
        ├── getSuccessMessage()
        └── isRegistrationSuccessful()
```

## 🔀 Test Data Flow

```
Test Case
    │
    ├─► generateUniqueUsername()
    │   └─► Returns: user_1733145600000
    │
    ├─► getValidRegistrationData()
    │   └─► Returns: Complete valid data object
    │
    └─► Registration Form
        │
        ├─► Valid Data ─► Success ✓
        │                 └─► Welcome message
        │
        └─► Invalid Data ─► Validation Error ⚠
                           └─► Error messages
```

## 🎨 Selector Strategy

```
Element Identification Strategy

Option 1: CSS Selector
├── Fast performance
├── Simple syntax
└── Example: #customer\.firstName

Option 2: XPath Selector
├── More flexible
├── Can traverse DOM
└── Example: //input[@id='customer.firstName']

Both used in TC07 to demonstrate versatility
```

## 📊 Test Results Flow

```
Test Execution
    │
    ├─► Success Path
    │   ├── All assertions pass ✓
    │   ├── Green in report
    │   └── No screenshots
    │
    └─► Failure Path
        ├── Assertion fails ✗
        ├── Red in report
        ├── Screenshot captured
        └── Saved to screenshots/
```

## 🔧 Fixture Pattern

```
Base Playwright Test
        │
        │ extends
        ▼
Custom Test with Fixtures
        │
        │ provides
        ▼
    { registrationPage }
        │
        │ automatically initialized
        ▼
Test Function receives ready-to-use page object

Example:
test('My test', async ({ registrationPage }) => {
  // registrationPage is ready!
  await registrationPage.navigateToRegistrationPage();
});
```

## 🎣 Hooks Execution Order

```
Test Suite Start
    │
    ├─► Test 1
    │   ├── beforeEach ───► Navigate & Setup
    │   ├── Test Body ────► Execute test logic
    │   └── afterEach ────► Screenshot if failed
    │
    ├─► Test 2
    │   ├── beforeEach ───► Navigate & Setup
    │   ├── Test Body ────► Execute test logic
    │   └── afterEach ────► Screenshot if failed
    │
    └─► ...more tests
```

## 📁 File Dependencies

```
registration.spec.ts
    │
    ├── import { test, expect } from '../fixtures/pageFixtures'
    │                                       │
    │                                       └── pageFixtures.ts
    │                                               │
    │                                               ├── import { RegistrationPage }
    │                                               │              │
    │                                               │              └── from '../pages/RegistrationPage'
    │                                               │                           │
    │                                               │                           └── RegistrationPage.ts
    │                                               │                                   │
    │                                               │                                   └── extends BasePage
    │                                               │                                           │
    │                                               │                                           └── BasePage.ts
    │                                               │
    │                                               └── import { test as base } from '@playwright/test'
```

## 🚀 Command Flow

```
npm test
    │
    ├─► Read playwright.config.ts
    │   ├── Load test directory: ./tests
    │   ├── Set baseURL
    │   └── Configure browsers (Chrome, Firefox, Safari)
    │
    ├─► Execute tests in parallel
    │   ├── Test 1 on Chromium
    │   ├── Test 2 on Chromium
    │   └── ... (parallel execution)
    │
    └─► Generate Reports
        ├── HTML Report (playwright-report/)
        ├── Console Output
        └── Screenshots (if failures)
```

## 🎓 Learning Path

```
1. Understand Structure
   └─► Read README.md

2. Learn Basics
   └─► Read QUICK_START.md

3. Study Test Cases
   └─► Read TEST_SPECIFICATION.md

4. Explore Code
   ├─► pages/BasePage.ts
   ├─► pages/RegistrationPage.ts
   ├─► fixtures/pageFixtures.ts
   └─► tests/registration.spec.ts

5. Run Tests
   └─► npm run test:ui

6. Extend
   └─► Add your own tests!
```

---

**Note**: Các diagrams này giúp visualize cấu trúc và flow của project. Sử dụng kết hợp với code để hiểu rõ hơn!
