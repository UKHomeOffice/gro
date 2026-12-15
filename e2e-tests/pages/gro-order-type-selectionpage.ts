import { basePage } from './base-page';

export class groOrderTypeSelectionPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Which type of order are you contacting us about? – Enquire about your certificate order – GOV.UK"
      : "Which type of order are you contacting us about? – Enquire about your certificate order – GOV.UK";
  }

  async selectOrderType(orderType: string) {
    await this.selectRadio(orderType);
  }

  async complete(orderType: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectOrderType(orderType);
    await this.clickContinueButton();
  }
}
