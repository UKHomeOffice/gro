import { basePage } from './base-page';

export class groCertificateTypeSelectionPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What type of certificate did you order? – Enquire about your certificate order – GOV.UK"
      : "What type of certificate did you order? – Enquire about your certificate order – GOV.UK";
  }

  async selectTypeOfCertOrdered(certificateType: string) {
    await this.selectRadio(certificateType);
  }

  async complete(certificateType: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectTypeOfCertOrdered(certificateType);
    await this.clickContinueButton();
  }
}
