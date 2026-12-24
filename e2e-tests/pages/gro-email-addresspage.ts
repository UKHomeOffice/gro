import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groEmailAddressPage extends basePage {
  readonly emailAddress: Locator;

  constructor(page: Page) {
    super(page);
    this.emailAddress = page.locator('#email-text');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your email address? – Enquire about your certificate order – GOV.UK"
      : "What is your email address? – Enquire about your certificate order – GOV.UK";
  }

  async enterYourEmail(email: string) {
    await this.emailAddress.fill(email);
  }

  async complete(email: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.enterYourEmail(email);
    await this.clickContinueButton();
  }
}
