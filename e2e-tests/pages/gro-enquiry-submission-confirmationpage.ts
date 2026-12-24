import { expect, Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class groEnquirySubmissionConfirmationPage extends basePage {
  readonly confirmationText: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmationText = page.getByRole('heading', {
      name: 'Thank you for contacting the General Register Office.',
      level: 1,
    });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Thank you for contacting the General Register Office. – Enquire about your certificate order – GOV.UK"
      : "Thank you for contacting the General Register Office. – Enquire about your certificate order – GOV.UK";
  }

  async assertSubmitted() {
    await expect(this.confirmationText).toBeVisible();
    await this.assertPageTitle(await this.expectedPageTitle());
  }
}
