import { basePage } from './base-page';

export class groAddressCountryPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What country is your address located? – Enquire about your certificate order – GOV.UK"
      : "What country is your address located? – Enquire about your certificate order – GOV.UK";
  }

  async enterYourCountry(country: string) {
    await this.selectCountry(country);
    await this.clickContinueButton();
  }

  async complete(country: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.enterYourCountry(country);
  }
}
