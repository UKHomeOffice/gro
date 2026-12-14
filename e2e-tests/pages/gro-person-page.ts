import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groPersonPage extends basePage {
  readonly personName: Locator;

  constructor(page: Page) {
    super(page);
    this.personName = page.locator('#person-text');
  }

  async expectedPageTitle(personLabel: string): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? `Error: ${personLabel} – Enquire about your certificate order – GOV.UK`
      : `${personLabel} – Enquire about your certificate order – GOV.UK`;
  }

  async enterPersonName(name: string) {
    await this.personName.fill(name);
  }

  async complete(personLabel: string, personName: string) {
    await this.assertPageTitle(await this.expectedPageTitle(personLabel));

    await this.fillInputByLabel(personLabel, personName);
    await this.clickContinueButton();
  }

  async completeUsingVisibleLabel(personName: string) {
    const supportedLabels = [
      'Tell us the full names of the person in the certificate you requested',
      'Whose name, including all middle names, is on the certificate you received?',
      'Whose name, including any middle names, is on the certificate you ordered?',
    ];

    for (const label of supportedLabels) {
      const control = this.page.getByLabel(label, { exact: true });

      if (await control.count()) {
        await control.fill(personName);
        await this.clickContinueButton();
        return;
      }
    }

    throw new Error('No supported person-name label found on GRO person page');
  }
}
