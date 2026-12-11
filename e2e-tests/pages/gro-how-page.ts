import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class groHowPage extends basePage {
  readonly onlineText: Locator;
  readonly telephoneText: Locator;

  constructor(page: Page) {
          super(page);
          this.onlineText = page.locator('#online-toggle-text');
          this.telephoneText = page.locator('#telephone-toggle-text');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: How did you place your order? – Enquire about your certificate order – GOV.UK"
      : "How did you place your order? – Enquire about your certificate order – GOV.UK";
  }

  async selectOrderByPost() {
    await this.selectRadio('Post');
  }

  async selectOnlineOrder(orderNumber: string) {
    await this.selectRadio('Online');
    await this.fillInput(this.onlineText, orderNumber);
  }

  async selectTelephoneOrder(orderNumber: string) {
    await this.selectRadio('Telephone');
    await this.telephoneText.fill(orderNumber);
  }

  async complete(howPlaced: 'Online' | 'Telephone' | 'Post', onlineOrderNo: string, telephoneOrderNo: string) {
   //  await this.assertPageTitle(await this.expectedPageTitle());
    
    if (howPlaced === 'Online') {
      await this.selectOnlineOrder(onlineOrderNo);
    } else if (howPlaced === 'Telephone') {
      await this.selectTelephoneOrder(telephoneOrderNo);
    } else {
      await this.selectOrderByPost();
    }

    await this.clickContinueButton();
  }
}
