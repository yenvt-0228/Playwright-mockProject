import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {
  // CSS Selectors
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneInput: Locator;
  readonly ssnInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly successMessage: Locator;
  readonly welcomeTitle: Locator;

  // XPath Selectors
  readonly firstNameInputXPath = "//input[@id='customer.firstName']";
  readonly lastNameInputXPath = "//input[@id='customer.lastName']";
  readonly usernameInputXPath = "//input[@id='customer.username']";
  readonly registerButtonXPath = "//input[@value='Register']";
  readonly errorMessageXPath = "//span[@class='error']";

  constructor(page: Page) {
    super(page);
    
    // Initialize CSS selectors
    this.firstNameInput = page.locator('#customer\\.firstName');
    this.lastNameInput = page.locator('#customer\\.lastName');
    this.addressInput = page.locator('#customer\\.address\\.street');
    this.cityInput = page.locator('#customer\\.address\\.city');
    this.stateInput = page.locator('#customer\\.address\\.state');
    this.zipCodeInput = page.locator('#customer\\.address\\.zipCode');
    this.phoneInput = page.locator('#customer\\.phoneNumber');
    this.ssnInput = page.locator('#customer\\.ssn');
    this.usernameInput = page.locator('#customer\\.username');
    this.passwordInput = page.locator('#customer\\.password');
    this.confirmPasswordInput = page.locator('#repeatedPassword');
    this.registerButton = page.locator('input[value="Register"]');
    this.successMessage = page.locator('#rightPanel h1');
    this.welcomeTitle = page.locator('#rightPanel p');
  }

  /**
   * Navigate to registration page
   */
  async navigateToRegistrationPage() {
    await this.goto('/parabank/register.htm');
  }

  /**
   * Fill registration form with valid required fields only
   */
  async fillRequiredFields(data: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    ssn: string;
    username: string;
    password: string;
  }) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.addressInput.fill(data.address);
    await this.cityInput.fill(data.city);
    await this.stateInput.fill(data.state);
    await this.zipCodeInput.fill(data.zipCode);
    await this.ssnInput.fill(data.ssn);
    await this.usernameInput.fill(data.username);
    await this.passwordInput.fill(data.password);
    await this.confirmPasswordInput.fill(data.password);
  }

  /**
   * Fill registration form with all fields including phone
   */
  async fillAllFields(data: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
    ssn: string;
    username: string;
    password: string;
  }) {
    await this.fillRequiredFields(data);
    await this.phoneInput.fill(data.phone);
  }

  /**
   * Fill registration form using XPath selectors
   */
  async fillFormUsingXPath(data: {
    firstName: string;
    lastName: string;
    username: string;
  }) {
    await this.fillInputByXPath(this.firstNameInputXPath, data.firstName);
    await this.fillInputByXPath(this.lastNameInputXPath, data.lastName);
    await this.fillInputByXPath(this.usernameInputXPath, data.username);
  }

  /**
   * Click register button using CSS selector
   */
  async clickRegister() {
    await this.registerButton.click();
  }

  /**
   * Click register button using XPath selector
   */
  async clickRegisterByXPath() {
    await this.clickByXPath(this.registerButtonXPath);
  }

  /**
   * Get error message for a specific field
   */
  async getFieldErrorMessage(fieldId: string): Promise<string> {
    const errorLocator = this.page.locator(`#${fieldId}\\.errors`);
    return await errorLocator.textContent() || '';
  }

  /**
   * Get all error messages on the page using XPath
   */
  async getAllErrorMessages(): Promise<string[]> {
    const errors = await this.page.locator(`xpath=${this.errorMessageXPath}`).all();
    const errorMessages: string[] = [];
    for (const error of errors) {
      const text = await error.textContent();
      if (text) errorMessages.push(text.trim());
    }
    return errorMessages;
  }

  /**
   * Get success message after registration
   */
  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.textContent() || '';
  }

  /**
   * Get welcome message after registration
   */
  async getWelcomeMessage(): Promise<string> {
    return await this.welcomeTitle.textContent() || '';
  }

  /**
   * Check if registration was successful
   */
  async isRegistrationSuccessful(): Promise<boolean> {
    const url = this.getCurrentUrl();
    return url.includes('register.htm') && await this.successMessage.isVisible();
  }

  /**
   * Clear all form fields
   */
  async clearAllFields() {
    await this.firstNameInput.clear();
    await this.lastNameInput.clear();
    await this.addressInput.clear();
    await this.cityInput.clear();
    await this.stateInput.clear();
    await this.zipCodeInput.clear();
    await this.phoneInput.clear();
    await this.ssnInput.clear();
    await this.usernameInput.clear();
    await this.passwordInput.clear();
    await this.confirmPasswordInput.clear();
  }

  /**
   * Check if field has error
   */
  async hasFieldError(fieldId: string): Promise<boolean> {
    const errorLocator = this.page.locator(`#${fieldId}\\.errors`);
    return await errorLocator.isVisible();
  }

  /**
   * Get username field value
   */
  async getUsernameValue(): Promise<string> {
    return await this.usernameInput.inputValue();
  }

  /**
   * Check if register button is enabled
   */
  async isRegisterButtonEnabled(): Promise<boolean> {
    return await this.registerButton.isEnabled();
  }
}
