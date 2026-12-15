import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groAdditionalInformationPage extends basePage {
  readonly additionalNames: Locator;
  readonly additionalText: Locator;

  constructor(page: Page) {
    super(page);
    this.additionalNames = page.locator('#additional-names');
    this.additionalText = page.locator('#additional-text');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Additional information – Enquire about your certificate order – GOV.UK"
      : "Additional information – Enquire about your certificate order – GOV.UK";
  }

  async enterNamePlusMiddleNameOnCert(info: string) {
    await this.additionalNames.fill(info);
  }

  async enterAdditionalInfo(info: string) {
    await this.additionalText.fill(info);
  }

  async previousContactEnquiry(response: 'Yes' | 'No') {
    await this.selectRadio(response);
  }

  async complete(additionalNames: string | null, additionalText: string, previousContact: 'Yes' | 'No') {
    await this.assertPageTitle(await this.expectedPageTitle());

    if (additionalNames) {
      await this.enterNamePlusMiddleNameOnCert(additionalNames);
    }

    await this.enterAdditionalInfo(additionalText);
    await this.previousContactEnquiry(previousContact);
    await this.clickContinueButton();
  }
}
