import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groContactNamePage extends basePage {
  readonly fullName: Locator;

  constructor(page: Page) {
    super(page);
    this.fullName = page.locator('#name-text');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your full name? – Enquire about your certificate order – GOV.UK"
      : "What is your full name? – Enquire about your certificate order – GOV.UK";
  }

  async enterYourFullName(fullName: string) {
    await this.fullName.fill(fullName);
  }

  async complete(fullName: string) {
   //  await this.assertPageTitle(await this.expectedPageTitle());
    
    await this.enterYourFullName(fullName);
    await this.clickContinueButton();
  }
}
