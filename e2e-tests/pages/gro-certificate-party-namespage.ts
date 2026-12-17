import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groCertificatePartyNamesPage extends basePage {
  readonly partyOneName: Locator;
  readonly partyTwoName: Locator;

  constructor(page: Page) {
    super(page);
    this.partyOneName = page.locator('#person-one');
    this.partyTwoName = page.locator('#person-two');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Tell us the full names of party one on the certificate you requested – Enquire about your certificate order – GOV.UK"
      : "Tell us the full names of party one on the certificate you requested – Enquire about your certificate order – GOV.UK";
  }

  async enterPartyOneName(name: string) {
    await this.partyOneName.fill(name);
  }

  async enterPartyTwoName(name: string) {
    await this.partyTwoName.fill(name);
  }

  async complete(partyOneName: string, partyTwoName: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.enterPartyOneName(partyOneName);
    await this.enterPartyTwoName(partyTwoName);
    await this.clickContinueButton();
  }
}
