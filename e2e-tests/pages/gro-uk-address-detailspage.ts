import { basePage, type UkAddress } from './base-page';

export class groUkAddressDetailsPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your address? – Enquire about your certificate order – GOV.UK"
      : "What is your address? – Enquire about your certificate order – GOV.UK";
  }

  async enterYourAddress(address: UkAddress) {
    await this.fillInputByLabel('Building and street', address.addressLineOne);
    await this.fillInputByLabel('Address line 2', address.addressLineTwo);
    await this.fillInputByLabel('Town or city', address.townOrCity);
    await this.fillInputByLabel('County', address.county);
    await this.fillInputByLabel('Postcode', address.postcode);
  }

  async complete(address: UkAddress) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.enterYourAddress(address);
    await this.clickContinueButton();
  }
}
