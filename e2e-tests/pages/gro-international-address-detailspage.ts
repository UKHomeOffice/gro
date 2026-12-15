import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groInternationalAddressDetailsPage extends basePage {
  readonly address: Locator;

  constructor(page: Page) {
    super(page);
    this.address = page.locator('#nonUkAddress');
  }

  async expectedPageTitle(country: string): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? `Error: Enter your address in ${country} – Enquire about your certificate order – GOV.UK`
      : `Enter your address in ${country} – Enquire about your certificate order – GOV.UK`;
  }

  async enterYourAddressIn(fullAddress: string) {
    await this.address.fill(fullAddress);
  }

  async complete(country: string, fullAddress: string) {
    await this.assertPageTitle(await this.expectedPageTitle(country));
    
    await this.enterYourAddressIn(fullAddress);
    await this.clickContinueButton();
  }
}
