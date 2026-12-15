import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groEnquiryOrComplaintDetailsPage extends basePage {
  readonly detailsText: Locator;
  readonly existingOrderOptions: Locator;
  readonly previousContactOptions: Locator;

  constructor(page: Page) {
    super(page);
    this.detailsText = page.locator('#details-text');
    this.existingOrderOptions = page.locator("input[name='existing-radio']");
    this.previousContactOptions = page.locator("input[name='previous-radio']");
  }

  async expectedPageTitle(kind: 'complaint' | 'enquiry'): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? `Error: Provide details of your ${kind} – Enquire about your certificate order – GOV.UK`
      : `Provide details of your ${kind} – Enquire about your certificate order – GOV.UK`;
  }

  async enterComplaintDetails(details: string) {
    await this.detailsText.fill(details);
  }

  async existingOrder(response: 'Yes' | 'No') {
    await this.existingOrderOptions.and(this.page.locator(`[value='${response.toLowerCase()}']`)).check();
  }

  async previousComplaint(response: 'Yes' | 'No') {
    await this.previousContactOptions.and(this.page.locator(`[value='${response.toLowerCase()}']`)).check();
  }

  async complete(kind: 'complaint' | 'enquiry', detailsText: string, existing: 'Yes' | 'No', previous: 'Yes' | 'No') {
    await this.assertPageTitle(await this.expectedPageTitle(kind));

    await this.detailsText.fill(detailsText);
    await this.existingOrder(existing);
    await this.previousComplaint(previous);
    await this.clickContinueButton();
  }

  async completeValidationComplaintPath(kind: 'complaint' | 'enquiry', detailsText: string) {
    await this.assertPageTitle(await this.expectedPageTitle(kind));

    await this.enterComplaintDetails(detailsText);
    await this.existingOrder('Yes');
    await this.previousComplaint('Yes');
    await this.clickContinueButton();
  }
}
