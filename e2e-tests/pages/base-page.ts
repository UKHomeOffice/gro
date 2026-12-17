import { expect, Locator, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export type UkAddress = {
    addressLineOne: string;
    addressLineTwo: string;
    townOrCity: string;
    county: string;
    postcode: string;
};

export class basePage {
    readonly page: Page;
    readonly headerText: Locator;
    readonly continueButton: Locator;
    readonly errorSummaryTitle: Locator;
    readonly errorSummaryListItems: Locator;
    readonly headerLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.headerText = page.locator('h1');
        this.continueButton = page.locator("input[value='Continue']");
        this.errorSummaryTitle = page.locator('#error-summary-title');
        this.errorSummaryListItems = page.locator('.govuk-error-summary__list li a');
        this.headerLink = page.getByRole('link', { name: 'Enquire about your certificate order' });
    }

    async assertPageTitle(title: string) {
        await expect(this.page).toHaveTitle(title);
    }

    async assertAccessibility() {
        const results = await this.scanForAccessibilityIssues();
        // Record violations without stopping the test; it still fails in the final report.That what the expect.soft does.
        // Format violation details as JSON with two-space indentation for readability.
        expect.soft(results.violations, JSON.stringify(results.violations, null, 0)).toEqual([]);
    }
    
    async scanForAccessibilityIssues() {
        await this.page.waitForLoadState('load');
        await expect(this.headerText).toBeVisible();

        return new AxeBuilder({ page: this.page })
            // Runs axe in legacy mode: analyses/scans the current page context, without opening a new page
            .setLegacyMode()
            .withTags([
                'wcag2a',
                'wcag2aa',
            ])
            .analyze();
    }

    async clickContinueButton() {
        await this.continueButton.click();
    }

    async clickBackLink(linkText = 'Back') {
        await this.page.getByRole('link', { name: linkText, exact: true }).click();
    }

    async selectRadio(optionText: string) {
        await this.page.getByRole('radio', { name: optionText, exact: true }).check();
    }

    async fillInput(loctor: Locator, value: string) {
        await loctor.fill(value);
        await this.page.keyboard.press('Tab');
    }

    async fillInputByLabel(label: string, value: string) {
        await this.page.getByLabel(label, { exact: true }).fill(value);
    }

    async fillTextAreaByLabel(label: string, value: string) {
        await this.page.getByLabel(label, { exact: true }).fill(value);
    }

    async enterDate(dateValue: string) {
        const [day, month, year] = dateValue.split('/');
        await this.page.getByLabel('Day').fill(day);
        await this.page.getByLabel('Month').fill(month);
        await this.page.getByLabel('Year').fill(year);
    }

    async getErrorSummaryHeaderText(): Promise<string> {
        return (await this.errorSummaryTitle.textContent())?.trim() || '';
    }

    async getErrorMessageDetailText(): Promise<string> {
        return (await this.errorSummaryListItems.first().textContent())?.trim() || '';
    }

    async getErrorLinkByText(errorText: string): Promise<string> {
        return (await this.page.getByRole('link', { name: errorText, exact: true }).first().textContent())?.trim() || '';
    }

    async selectCountry(country: string) {
        const countryControl = this.page.locator('#country-select').first();
        const isVisible = await countryControl.isVisible();

        if (isVisible) {
            const tagName = await countryControl.evaluate(el => el.tagName.toLowerCase());

            if (tagName === 'select') {
                await this.page.selectOption('#country-select', { label: country });
                return;
            }

            await countryControl.fill(country);

            if (country === 'Invalid country') {
                await this.page.keyboard.press('Tab');
                return;
            }

            await this.page.keyboard.press('ArrowDown');
            await this.page.keyboard.press('Enter');
            await this.page.keyboard.press('Tab');
            return;
        }

        const typeaheadInput = this.page.locator('.autocomplete__input').first();
        await typeaheadInput.fill(country);
        await this.page.keyboard.press('Tab');
    }
}
