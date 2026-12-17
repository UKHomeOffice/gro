import { basePage } from './base-page';

export class groContactReasonSelectionPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What would you like to contact us about? – Enquire about your certificate order – GOV.UK"
      : "What would you like to contact us about? – Enquire about your certificate order – GOV.UK";
  }

  async selectReasonForContact(reason: string) {
    await this.selectRadio(reason);
  }

  async complete(reason: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectReasonForContact(reason);
    await this.clickContinueButton();
  }
}
