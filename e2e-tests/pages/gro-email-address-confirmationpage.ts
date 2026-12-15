import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groEmailAddressConfirmationPage extends basePage {
  readonly displayedEmail: Locator;

  constructor(page: Page) {
    super(page);
    this.displayedEmail = page.locator('.govuk-inset-text');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Is the email address you entered correct? – Enquire about your certificate order – GOV.UK"
      : "Is the email address you entered correct? – Enquire about your certificate order – GOV.UK";
  }

  async confirmEmailIsCorrect(isCorrect: 'Yes' | 'No') {
    await this.selectRadio(isCorrect);
  }

  async complete(isCorrect: 'Yes' | 'No') {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.confirmEmailIsCorrect(isCorrect);
    await this.clickContinueButton();
  }
}
