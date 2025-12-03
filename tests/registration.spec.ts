import { test, expect } from '../fixtures/pageFixtures';

/**
 * Test Suite: User Registration Feature
 * Description: Comprehensive tests for ParaBank user registration functionality
 * Includes: Form validation, successful registration, XPath/CSS selectors, hooks
 */

// Test data helper function
function generateUniqueUsername(): string {
  return `user_${Date.now()}`;
}

function getValidRegistrationData() {
  return {
    firstName: 'John',
    lastName: 'Doe',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    ssn: '123-45-6789',
    username: generateUniqueUsername(),
    password: 'Password123',
  };
}

function getValidRegistrationDataWithPhone() {
  return {
    ...getValidRegistrationData(),
    phone: '555-1234',
  };
}

// Hooks
test.beforeEach(async ({ registrationPage }) => {
  // Navigate to registration page before each test
  await registrationPage.navigateToRegistrationPage();
  
  // Wait for page to load
  await registrationPage.page.waitForLoadState('networkidle');
});

test.afterEach(async ({ page }, testInfo) => {
  // Take screenshot on failure
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({ 
      path: `screenshots/failure-${testInfo.title}-${Date.now()}.png`,
      fullPage: true 
    });
  }
});

test.describe('Test Scenario 1: Successful User Registration', () => {
  
  /**
   * TC01: Register user with valid required fields
   * Objective: Verify successful registration when all required fields are filled
   */
  test('TC01: Register user with valid required fields', async ({ registrationPage }) => {
    // Arrange
    const testData = getValidRegistrationData();
    
    // Act
    await registrationPage.fillRequiredFields(testData);
    await registrationPage.clickRegister();
    
    // Wait for registration to complete
    await registrationPage.page.waitForLoadState('networkidle');
    
    // Assert
    const successMessage = await registrationPage.getSuccessMessage();
    expect(successMessage).toContain('Welcome');
    
    const welcomeMessage = await registrationPage.getWelcomeMessage();
    expect(welcomeMessage).toContain('Your account was created successfully');
    
    // Verify URL changed after successful registration
    const currentUrl = registrationPage.getCurrentUrl();
    expect(currentUrl).toContain('parabank');
  });

  /**
   * TC02: Register user with all fields filled (including optional fields)
   * Objective: Verify successful registration with all fields including phone
   */
  test('TC02: Register user with all fields filled including phone', async ({ registrationPage }) => {
    // Arrange
    const testData = getValidRegistrationDataWithPhone();
    
    // Act
    await registrationPage.fillAllFields(testData);
    await registrationPage.clickRegister();
    
    // Wait for registration to complete
    await registrationPage.page.waitForLoadState('networkidle');
    
    // Assert
    const successMessage = await registrationPage.getSuccessMessage();
    expect(successMessage).toContain('Welcome');
    
    const welcomeMessage = await registrationPage.getWelcomeMessage();
    expect(welcomeMessage).toContain('Your account was created successfully');
    
    const isSuccessful = await registrationPage.isRegistrationSuccessful();
    expect(isSuccessful).toBeTruthy();
  });
});

test.describe('Test Scenario 2: Form Validation - Required Fields', () => {
  
  /**
   * TC03: Empty required fields validation - First Name
   * Objective: Verify validation error when First Name field is left empty
   */
  test('TC03: Empty First Name field shows validation error', async ({ registrationPage }) => {
    // Arrange
    const testData = getValidRegistrationData();
    
    // Act - Fill all fields except First Name
    await registrationPage.lastNameInput.fill(testData.lastName);
    await registrationPage.addressInput.fill(testData.address);
    await registrationPage.cityInput.fill(testData.city);
    await registrationPage.stateInput.fill(testData.state);
    await registrationPage.zipCodeInput.fill(testData.zipCode);
    await registrationPage.ssnInput.fill(testData.ssn);
    await registrationPage.usernameInput.fill(testData.username);
    await registrationPage.passwordInput.fill(testData.password);
    await registrationPage.confirmPasswordInput.fill(testData.password);
    
    // Leave First Name empty
    await registrationPage.firstNameInput.clear();
    
    await registrationPage.clickRegister();
    
    // Wait for validation
    await registrationPage.page.waitForTimeout(1000);
    
    // Assert - Check for error message
    const errorMessage = await registrationPage.getFieldErrorMessage('customer.firstName');
    expect(errorMessage).toContain('First name is required');
    
    // Verify we're still on registration page
    const currentUrl = registrationPage.getCurrentUrl();
    expect(currentUrl).toContain('register.htm');
  });

  /**
   * TC04: Empty required fields validation - Username
   * Objective: Verify validation error when Username field is left empty
   */
  test('TC04: Empty Username field shows validation error', async ({ registrationPage }) => {
    // Arrange
    const testData = getValidRegistrationData();
    
    // Act - Fill all fields except Username
    await registrationPage.firstNameInput.fill(testData.firstName);
    await registrationPage.lastNameInput.fill(testData.lastName);
    await registrationPage.addressInput.fill(testData.address);
    await registrationPage.cityInput.fill(testData.city);
    await registrationPage.stateInput.fill(testData.state);
    await registrationPage.zipCodeInput.fill(testData.zipCode);
    await registrationPage.ssnInput.fill(testData.ssn);
    await registrationPage.passwordInput.fill(testData.password);
    await registrationPage.confirmPasswordInput.fill(testData.password);
    
    // Leave Username empty
    await registrationPage.usernameInput.clear();
    
    await registrationPage.clickRegister();
    
    // Wait for validation
    await registrationPage.page.waitForTimeout(1000);
    
    // Assert
    const errorMessage = await registrationPage.getFieldErrorMessage('customer.username');
    expect(errorMessage).toContain('Username is required');
    
    const currentUrl = registrationPage.getCurrentUrl();
    expect(currentUrl).toContain('register.htm');
  });

  /**
   * TC05: Password confirmation mismatch validation
   * Objective: Verify validation error when passwords don't match
   */
  test('TC05: Password mismatch shows validation error', async ({ registrationPage }) => {
    // Arrange
    const testData = getValidRegistrationData();
    
    // Act
    await registrationPage.fillRequiredFields(testData);
    
    // Change confirm password to not match
    await registrationPage.confirmPasswordInput.clear();
    await registrationPage.confirmPasswordInput.fill('DifferentPassword456');
    
    await registrationPage.clickRegister();
    
    // Wait for validation
    await registrationPage.page.waitForTimeout(1000);
    
    // Assert
    const errorMessage = await registrationPage.getFieldErrorMessage('repeatedPassword');
    expect(errorMessage).toContain('Passwords did not match');
    
    // Verify form was not submitted
    const currentUrl = registrationPage.getCurrentUrl();
    expect(currentUrl).toContain('register.htm');
  });
});

test.describe('Test Scenario 3: Form Validation - Multiple Empty Fields', () => {
  
  /**
   * TC06: Multiple empty required fields validation
   * Objective: Verify that all validation errors are displayed for multiple empty fields
   */
  test('TC06: Multiple empty fields show multiple validation errors', async ({ registrationPage }) => {
    // Act - Click register without filling any fields
    await registrationPage.clickRegister();
    
    // Wait for validation messages
    await registrationPage.page.waitForTimeout(1000);
    
    // Assert - Check for multiple error messages using XPath
    const allErrors = await registrationPage.getAllErrorMessages();
    
    expect(allErrors.length).toBeGreaterThan(0);
    
    // Verify specific required field errors
    const firstNameError = await registrationPage.getFieldErrorMessage('customer.firstName');
    expect(firstNameError).toContain('First name is required');
    
    const lastNameError = await registrationPage.getFieldErrorMessage('customer.lastName');
    expect(lastNameError).toContain('Last name is required');
    
    const addressError = await registrationPage.getFieldErrorMessage('customer.address.street');
    expect(addressError).toContain('Address is required');
    
    const usernameError = await registrationPage.getFieldErrorMessage('customer.username');
    expect(usernameError).toContain('Username is required');
    
    // Verify form was not submitted
    const currentUrl = registrationPage.getCurrentUrl();
    expect(currentUrl).toContain('register.htm');
  });
});

test.describe('Test Scenario 4: XPath and CSS Selectors Usage', () => {
  
  /**
   * TC07: Fill and submit form using mixed selectors (XPath and CSS)
   * Objective: Verify form interaction works with both XPath and CSS selectors
   */
  test('TC07: Form submission works with mixed XPath and CSS selectors', async ({ registrationPage }) => {
    // Arrange
    const testData = getValidRegistrationData();
    
    // Act - Use XPath selectors for some fields
    await registrationPage.fillInputByXPath(registrationPage.firstNameInputXPath, testData.firstName);
    await registrationPage.fillInputByXPath(registrationPage.lastNameInputXPath, testData.lastName);
    
    // Use CSS selectors for other fields
    await registrationPage.addressInput.fill(testData.address);
    await registrationPage.cityInput.fill(testData.city);
    await registrationPage.stateInput.fill(testData.state);
    await registrationPage.zipCodeInput.fill(testData.zipCode);
    await registrationPage.ssnInput.fill(testData.ssn);
    
    // Use XPath for username
    await registrationPage.fillInputByXPath(registrationPage.usernameInputXPath, testData.username);
    
    // Use CSS for passwords
    await registrationPage.passwordInput.fill(testData.password);
    await registrationPage.confirmPasswordInput.fill(testData.password);
    
    // Submit using XPath selector
    await registrationPage.clickRegisterByXPath();
    
    // Wait for registration to complete
    await registrationPage.page.waitForLoadState('networkidle');
    
    // Assert - Verify registration successful
    const successMessage = await registrationPage.getSuccessMessage();
    expect(successMessage).toContain('Welcome');
    
    // Verify using XPath to get text
    const welcomeMessageByXPath = await registrationPage.getTextByXPath("//p[contains(text(), 'Your account was created')]");
    expect(welcomeMessageByXPath).toContain('Your account was created successfully');
  });
});

test.describe('Additional Test Cases', () => {
  
  /**
   * TC08: Empty all fields validation
   * Objective: Verify behavior when form is submitted completely empty
   */
  test('TC08: Submit empty form shows all required field errors', async ({ registrationPage }) => {
    // Act - Submit without filling anything
    await registrationPage.clickRegister();
    
    // Wait for validation
    await registrationPage.page.waitForTimeout(1000);
    
    // Assert - Verify multiple errors are shown
    const hasFirstNameError = await registrationPage.hasFieldError('customer.firstName');
    const hasLastNameError = await registrationPage.hasFieldError('customer.lastName');
    const hasAddressError = await registrationPage.hasFieldError('customer.address.street');
    
    expect(hasFirstNameError).toBeTruthy();
    expect(hasLastNameError).toBeTruthy();
    expect(hasAddressError).toBeTruthy();
    
    // Verify form was not submitted
    const currentUrl = registrationPage.getCurrentUrl();
    expect(currentUrl).toContain('register.htm');
  });
});
