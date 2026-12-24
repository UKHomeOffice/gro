import { basePage } from './base-page';

export class groPaidServicePage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Which service did you pay for? – Enquire about your certificate order – GOV.UK"
      : "Which service did you pay for? – Enquire about your certificate order – GOV.UK";
  }

  async selectServiceYouPaidFor(serviceType: string) {
    await this.selectRadio(serviceType);
  }

  async complete(serviceType: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectServiceYouPaidFor(serviceType);
    await this.clickContinueButton();
  }
}
