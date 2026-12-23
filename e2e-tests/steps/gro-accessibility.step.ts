import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import { basePage } from '../pages/base-page';

const { When, Then } = createBdd(test);


Then('the {string} page should have no accessibility violations', async ({ pages }, arg: string) => {
  await pages.basePage.assertAccessibility();
});

When('I complete the {string} page with valid answers and continue', async ({ pages }, page: string) => {
  switch (page) {
    case "Which type of order are you contacting us about?":
      await pages.groOrderTypeSelectionPage.complete('Certificate order');
      break;

    case "Provide details of your enquiry / complaint":
      await pages.groEnquiryOrComplaintDetailsPage.complete('enquiry', c.ENQUIRY_DETAILS, 'Yes', 'No');
      break;

    case "Tell us the full names of party one on the certificate you requested":
      await pages.groCertificatePartyNamesPage.complete(c.PARTY_ONE_NAME, c.PARTY_TWO_NAME);
      break;

    case "Whose name, including any middle names, is on the certificate you ordered?":
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Order not received'), c.FULL_NAME);
      break;

    case "Additional information":
      await pages.groAdditionalInformationPage.complete(null, c.ENQUIRY_DETAILS, 'Yes');
      break;

    case "How did you place your order?":
      await pages.groOrderPlacementMethodPage.complete('Online', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      break;

    case "Which service did you pay for?":
      await pages.groPaidServicePage.complete('Standard');
      break;

    case "When did you place your order?":
      await pages.groOrderPlacementDatePage.complete('22/04/2023');
      break;

    case "What is your full name?":
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      break;

    case "What is your email address?":
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      break;

    case "Is the email address you entered correct?":
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      break;

    case "Enter your address in Haiti":
      await pages.groInternationalAddressDetailsPage.complete('Haiti', c.ADDRESS);
      break;

    case "What is your address?":
      await pages.groUkAddressDetailsPage.complete({
        addressLineOne: c.ADDRESS_LINE_1,
        addressLineTwo: c.ADDRESS_LINE_2,
        townOrCity: c.TOWN_OR_CITY,
        county: c.COUNTY,
        postcode: c.POSTCODE,
      });
      break;

    case "Is the information you have given us correct?":
      await pages.groCheckYourAnswersPage.submitQuestionnaire();
      break;

    default:
      throw new Error(`Invalid scenario: ${page}`);
  }
});


When('I complete the {string} page with valid answers by selecting {string} and continue', async ({ pages }, page: string, value: string) => {
  switch (page) {
    case "What type of certificate did you order?":
      await pages.groCertificateTypeSelectionPage.complete(value);
      break;
    case "What would you like to contact us about?":
      await pages.groContactReasonSelectionPage.complete(value);
      break;
    case "What country is your address located?":
      await pages.groAddressCountryPage.complete(value);
      break;
    default:
      throw new Error(`Invalid scenario: ${page}`);
  }
});