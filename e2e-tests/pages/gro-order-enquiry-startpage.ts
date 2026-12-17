import { basePage } from './base-page';
import { Page, Locator } from '@playwright/test';

export class groOrderEnquiryStartPage extends basePage {

    readonly acceptCookieButton: Locator;
    readonly hideThisMessageButton: Locator;

    constructor(page: Page) {
        super(page);
        this.acceptCookieButton = page.locator('#accept-cookies-button');
        this.hideThisMessageButton = page.locator('#hide-cookie-banner');
    }

    async expectedPageTitle(): Promise<string> {
        const title = await this.page.title();

        return title.startsWith('Error')
            ? "Error: Which type of order are you contacting us about? – Enquire about your certificate order – GOV.UK"
            : "Which type of order are you contacting us about? – Enquire about your certificate order – GOV.UK";
    }

    async navigateToUrl() {
        await this.page.goto('/about');

        await this.assertPageTitle(await this.expectedPageTitle());

        if (await this.acceptCookieButton.isVisible()) {
            await this.acceptCookieButton.click();
        }

        if (await this.hideThisMessageButton.isVisible()) {
            await this.hideThisMessageButton.click();
        }
    }
}
