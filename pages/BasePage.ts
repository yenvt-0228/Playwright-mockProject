import { Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string) {
    await this.page.goto(url);
  }

  /**
   * Fill input field using CSS selector
   */
  async fillInput(selector: string, value: string) {
    await this.page.fill(selector, value);
  }

  /**
   * Fill input field using XPath selector
   */
  async fillInputByXPath(xpath: string, value: string) {
    await this.page.locator(`xpath=${xpath}`).fill(value);
  }

  /**
   * Click element using CSS selector
   */
  async click(selector: string) {
    await this.page.click(selector);
  }

  /**
   * Click element using XPath selector
   */
  async clickByXPath(xpath: string) {
    await this.page.locator(`xpath=${xpath}`).click();
  }

  /**
   * Get text content from element
   */
  async getText(selector: string): Promise<string> {
    return await this.page.textContent(selector) || '';
  }

  /**
   * Get text content from element using XPath
   */
  async getTextByXPath(xpath: string): Promise<string> {
    return await this.page.locator(`xpath=${xpath}`).textContent() || '';
  }

  /**
   * Check if element is visible
   */
  async isVisible(selector: string): Promise<boolean> {
    return await this.page.isVisible(selector);
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout: number = 5000) {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Clear input field
   */
  async clearInput(selector: string) {
    await this.page.fill(selector, '');
  }
}
