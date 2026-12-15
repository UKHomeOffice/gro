import { basePage } from './base-page';

export class groOrderPlacementDatePage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: When did you place your order? – Enquire about your certificate order – GOV.UK"
      : "When did you place your order? – Enquire about your certificate order – GOV.UK";
  }

  async enterOrderDate(orderDate: string) {
    await this.enterDate(orderDate);
  }

  async complete(orderDate: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.enterOrderDate(orderDate);
    await this.clickContinueButton();
  }
}
