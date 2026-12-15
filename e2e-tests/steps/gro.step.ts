import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import type { GroSummaryData } from '../pages/gro-check-your-answerspage';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export const { Given, When, Then } = createBdd(test);

let checkYourAnswerData: GroSummaryData | undefined;

Given('I visit the General Register Office page', async ({ pages }) => {
  await pages.groOrderEnquiryStartPage.navigateToUrl();
});

Then('I see header link service name {string}', async ({ pages }, headerLink: string) => {
  await expect(pages.basePage.headerLink).toHaveText(headerLink);
});

When('I fill out my answers to the GRO questionnaire for {string}', async ({ pages }, description: string) => {
  checkYourAnswerData = undefined;
  const answers: Partial<GroSummaryData> = {};

  switch (description) {
    case 'S1 - Certificate Order (Order not received - Birth Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Certificate order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Order not received');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Birth');
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Order not received'), c.FULL_NAME);
      await pages.groAdditionalInformationPage.complete(null, c.ENQUIRY_DETAILS, 'Yes');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Online', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Standard');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '22/04/2023');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'Haiti');
      await pages.groInternationalAddressDetailsPage.complete('Haiti', c.ADDRESS);
      break;
    case 'S2 - Digital Image Order (Wrong order received - Marriage Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Online View Digital Image order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Wrong order received');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Marriage');
      await pages.groCertificatePartyNamesPage.complete(c.PARTY_ONE_NAME, c.PARTY_TWO_NAME);
      await pages.groAdditionalInformationPage.complete(c.FULL_NAME, c.ENQUIRY_DETAILS, 'No');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Online', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Priority');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '28/02/2022');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'Ukraine');
      await pages.groInternationalAddressDetailsPage.complete('Ukraine', c.ADDRESS);
      break;
    case 'S3 - PDF Order (Poor quality order - Death Cert)  Incorrect Email, UK':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'PDF order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Poor quality order');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Death');
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Poor quality order'), c.FULL_NAME);
      await pages.groAdditionalInformationPage.complete(null, c.ENQUIRY_DETAILS, 'Yes');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Telephone', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Standard');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '15/06/2023');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('No');
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'United Kingdom');
      await pages.groUkAddressDetailsPage.complete({
        addressLineOne: c.ADDRESS_LINE_1,
        addressLineTwo: c.ADDRESS_LINE_2,
        townOrCity: c.TOWN_OR_CITY,
        county: c.COUNTY,
        postcode: c.POSTCODE,
      });
      break;
    case 'S4 - General enquiry (Refund query - Adoption Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'General Enquiry');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Refund query');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Adoption');
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Refund query'), c.FULL_NAME);
      await pages.groAdditionalInformationPage.complete(null, c.ENQUIRY_DETAILS, 'No');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Post', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Priority');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '01/12/2023');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'France');
      await pages.groInternationalAddressDetailsPage.complete('France', c.ADDRESS);
      break;
    case 's5 - Certificate Order (Wrong order received - Birth Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Certificate order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Wrong order received');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Birth');
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Wrong order received'), c.FULL_NAME);
      await pages.groAdditionalInformationPage.complete(c.FULL_NAME, c.ENQUIRY_DETAILS, 'Yes');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Telephone', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Priority');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '23/04/2023');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('No');
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'Zambia');
      await pages.groInternationalAddressDetailsPage.complete('Zambia', c.ADDRESS);
      break;
    case 'S6 - Digital Image Order (Service compliant - Death Cert)  UK':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Online View Digital Image order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Service complaint');
      await pages.groEnquiryOrComplaintDetailsPage.complete('complaint', c.COMPLAINT_DETAILS, 'Yes', 'No');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Death');
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Service complaint'), c.FULL_NAME);
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Online', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Standard');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '05/08/2022');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'United Kingdom');
      await pages.groUkAddressDetailsPage.complete({
        addressLineOne: c.ADDRESS_LINE_1,
        addressLineTwo: c.ADDRESS_LINE_2,
        townOrCity: c.TOWN_OR_CITY,
        county: c.COUNTY,
        postcode: c.POSTCODE,
      });
      break;
    case 'S7 - PDF Order (Order not received  - Civil partnership Cert) Incorrect Email, UK':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'PDF order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Order not received');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Civil partnership');
      await pages.groCertificatePartyNamesPage.complete(c.PARTY_ONE_NAME, c.PARTY_TWO_NAME);
      await pages.groAdditionalInformationPage.complete(null, c.ENQUIRY_DETAILS, 'No');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Telephone', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Priority');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '16/06/2023');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('No');
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'United Kingdom');
      await pages.groUkAddressDetailsPage.complete({
        addressLineOne: c.ADDRESS_LINE_1,
        addressLineTwo: c.ADDRESS_LINE_2,
        townOrCity: c.TOWN_OR_CITY,
        county: c.COUNTY,
        postcode: c.POSTCODE,
      });
      break;
    case 'S8 - General Enquiry (Service compliant - Adoption Cert) UK':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'General Enquiry');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Service complaint');
      await pages.groEnquiryOrComplaintDetailsPage.complete('complaint',c.COMPLAINT_DETAILS, 'No', 'Yes');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'United Kingdom');
      await pages.groUkAddressDetailsPage.complete({
        addressLineOne: c.ADDRESS_LINE_1,
        addressLineTwo: c.ADDRESS_LINE_2,
        townOrCity: c.TOWN_OR_CITY,
        county: c.COUNTY,
        postcode: c.POSTCODE,
      });
      break;
    case 'S9 - Digital Image Order (Service compliant - Death Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Online View Digital Image order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Service complaint');
      await pages.groEnquiryOrComplaintDetailsPage.complete('complaint', c.COMPLAINT_DETAILS, 'No', 'No');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('No');
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'Haiti');
      await pages.groInternationalAddressDetailsPage.complete('Haiti', c.ADDRESS);
      break;
    case 'S10 - General Enquiry (Poor quality - Adoption Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'General Enquiry');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Poor quality order');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Adoption');
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Poor quality order'), c.FULL_NAME);
      await pages.groAdditionalInformationPage.complete(null, c.ENQUIRY_DETAILS, 'No');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Post', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Priority');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '01/01/2023');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'France');
      await pages.groInternationalAddressDetailsPage.complete('France', c.ADDRESS);
      break;
    case 'S11 - Certificate Order (Other issues and feedback - Marriage Cert) Incorrect Email, UK':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Certificate order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Other issues and feedback');
      await pages.groEnquiryOrComplaintDetailsPage.complete('enquiry', c.ENQUIRY_DETAILS, 'Yes', 'No');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Marriage');
      await pages.groCertificatePartyNamesPage.complete(c.PARTY_ONE_NAME, c.PARTY_TWO_NAME);
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Online', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Standard');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '22/10/2021');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('No');
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'United Kingdom');
      await pages.groUkAddressDetailsPage.complete({
        addressLineOne: c.ADDRESS_LINE_1,
        addressLineTwo: c.ADDRESS_LINE_2,
        townOrCity: c.TOWN_OR_CITY,
        county: c.COUNTY,
        postcode: c.POSTCODE,
      });
      break;
    case 'S12 - PDF Order (Other issues and feedback - Civil partnership Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'PDF order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Other issues and feedback');
      await pages.groEnquiryOrComplaintDetailsPage.complete('enquiry', c.ENQUIRY_DETAILS, 'No', 'Yes');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'Cuba');
      await pages.groInternationalAddressDetailsPage.complete('Cuba', c.ADDRESS);
      break;
    case 'S13 - Certificate Order (Poor Quality order - Birth Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Certificate order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Poor quality order');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Birth');
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Poor quality order'), c.FULL_NAME);
      await pages.groAdditionalInformationPage.complete(null, c.ENQUIRY_DETAILS, 'Yes');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Online', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Standard');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '22/04/2023');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'Haiti');
      await pages.groInternationalAddressDetailsPage.complete('Haiti', c.ADDRESS);
      break;
    case 'S14 - Digital Image Order (Wrong order received - Marriage Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Online View Digital Image order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Wrong order received');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Marriage');
      await pages.groCertificatePartyNamesPage.complete(c.PARTY_ONE_NAME, c.PARTY_TWO_NAME);
      await pages.groAdditionalInformationPage.complete(c.FULL_NAME, c.ENQUIRY_DETAILS, 'No');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Online', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Priority');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '28/02/2022');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'Ukraine');
      await pages.groInternationalAddressDetailsPage.complete('Ukraine', c.ADDRESS);
      break;
    case 'S15 - PDF Order (Service compliant - Civil partnership Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'PDF order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Service complaint');
      await pages.groEnquiryOrComplaintDetailsPage.complete('complaint', c.COMPLAINT_DETAILS, 'No', 'No');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('No');
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'Haiti');
      await pages.groInternationalAddressDetailsPage.complete('Haiti', c.ADDRESS);
      break;
    case 'S16 - General Enquiry (Poor quality order - Adoption Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'General Enquiry');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Poor quality order');
      await pages.groCertificateTypeSelectionPage.complete(answers.certificateType = 'Adoption');
      await pages.groCertificateNamePage.complete(pages.groCertificateNamePage.getTitleLabel('Poor quality order'), c.FULL_NAME);
      await pages.groAdditionalInformationPage.complete(null, c.ENQUIRY_DETAILS, 'No');
      await pages.groOrderPlacementMethodPage.complete(answers.howPlaced = 'Post', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
      await pages.groPaidServicePage.complete(answers.serviceType = 'Priority');
      await pages.groOrderPlacementDatePage.complete(answers.orderDate = '01/01/2023');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'France');
      await pages.groInternationalAddressDetailsPage.complete('France', c.ADDRESS);
      break;
    case 'S17 - Certificate Order (Service compliant - Marriage Cert)':
      await pages.groOrderTypeSelectionPage.complete(answers.orderType = 'Certificate order');
      await pages.groContactReasonSelectionPage.complete(answers.reason = 'Service complaint');
      await pages.groEnquiryOrComplaintDetailsPage.complete('complaint', c.COMPLAINT_DETAILS, 'No', 'Yes');
      await pages.groContactFullNamePage.complete(c.FULL_NAME);
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('No');
      await pages.groEmailAddressPage.complete(c.CONTACT_EMAIL_ADDRESS);
      await pages.groEmailAddressConfirmationPage.complete('Yes');
      await pages.groAddressCountryPage.complete(answers.country = 'United Kingdom');
      await pages.groUkAddressDetailsPage.complete({
        addressLineOne: c.ADDRESS_LINE_1,
        addressLineTwo: c.ADDRESS_LINE_2,
        townOrCity: c.TOWN_OR_CITY,
        county: c.COUNTY,
        postcode: c.POSTCODE,
      });
      break;
    default:
      throw new Error(`Invalid GRO scenario description: ${description}`);
  }


  // Validate that required summary answers are present
  if (answers.orderType === undefined || answers.reason === undefined || answers.country === undefined) {
    throw new Error(`Missing summary answers for GRO scenario: ${description}`);
  }
  checkYourAnswerData = {
    ...answers,
    orderType: answers.orderType,
    reason: answers.reason,
    country: answers.country,
  };
});

Then('I check the information given is correct', async ({ pages }) => {
  if (checkYourAnswerData === undefined) {
    throw new Error('GRO questionnaire answers have not been captured');
  }
  await pages.groCheckYourAnswersPage.assertSummaryPage(checkYourAnswerData);
});

Given('I am able to submit the GRO questionnaire', async ({ pages }) => {
  await pages.groCheckYourAnswersPage.submitQuestionnaire();
  await pages.groEnquirySubmissionConfirmationPage.assertSubmitted();
});

When('I change order type to {string} and service type to {string} type and continue', async ({ pages }, orderType: string, serviceType: string) => {
  await pages.groCheckYourAnswersPage.changeOrderType(orderType);
  await pages.groCheckYourAnswersPage.changeServiceType(serviceType);
});

Then('I check the {string} and {string} type changes are updated on the information summary page', async ({ pages }, orderType: string, serviceType: string) => {
  const values = await pages.groCheckYourAnswersPage.getOrderAndServiceValues();
  expect(values.orderChange).toBe(orderType);
  expect(values.serviceChange).toBe(serviceType);
});

When('I click on the header link', async ({ pages }) => {
  await pages.basePage.headerLink.click();
});

Then('I am returned back to home page', async ({ pages }) => {
  await expect(pages.basePage.headerLink).toBeVisible();
});

When('I select continue', async ({ pages }) => {
  await pages.basePage.clickContinueButton();
});

Then('I see {string} error header message displayed for GRO', async ({ pages }, expectedErrorMessage: string) => {
  expect(await pages.basePage.getErrorSummaryHeaderText()).toBe(expectedErrorMessage);
});

Then('I see {string} error message displayed for GRO', async ({ pages }, expectedErrorMessage: string) => {
  expect(await pages.basePage.getErrorMessageDetailText()).toBe(expectedErrorMessage);
});

Then('I see {string} error link message displayed for GRO', async ({ pages }, expectedErrorMessage: string) => {
  expect(await pages.basePage.getErrorLinkByText(expectedErrorMessage)).toBe(expectedErrorMessage);
});

When('I select order type {string} and click continue', async ({ pages }, orderType: string) => {
  await pages.groOrderTypeSelectionPage.complete(orderType);
});

When('I select reason for contacting us {string} and click continue', async ({ pages }, reason: string) => {
  await pages.groContactReasonSelectionPage.complete(reason);
});

When('I select certificate type {string} and click continue', async ({ pages }, certType: string) => {
  await pages.groCertificateTypeSelectionPage.complete(certType);
});

When('I enter full name on certificate and click continue', async ({ pages }) => {
  await pages.groCertificateNamePage.completeUsingVisibleLabel(c.FULL_NAME);
});

When('I enter additional information, select {string} and click continue', async ({ pages }, previousContact: string) => {
  await pages.groAdditionalInformationPage.complete(c.FULL_NAME, c.ENQUIRY_DETAILS, previousContact as 'Yes' | 'No');
});

When('I select {string} option and click continue', async ({ pages }, option: string) => {
  await pages.groOrderPlacementMethodPage.selectRadio(option);
  await pages.basePage.clickContinueButton();
});

When('I enter GRO reference number less than {int} characters {string} and click continue', async ({ pages }, arg: number, onlineOrderNo: string) => {
  await pages.groOrderPlacementMethodPage.fillInput(pages.groOrderPlacementMethodPage.onlineText, onlineOrderNo);
  await pages.basePage.clickContinueButton();
});

When('I enter GRO reference number more than {int} characters {string} and click continue', async ({ pages }, arg: number, onlineOrderNo: string) => {
  await pages.groOrderPlacementMethodPage.fillInput(pages.groOrderPlacementMethodPage.onlineText, onlineOrderNo);
  await pages.basePage.clickContinueButton();
});

When('I select how you placed order and click continue', async ({ pages }) => {
  await pages.groOrderPlacementMethodPage.complete('Post', c.ONLINE_ORDER_NO, c.TELEPHONE_ORDER_NO);
});

When('I select service type and click continue', async ({ pages }) => {
  await pages.groPaidServicePage.complete('Standard');
});

When('I enter order date {string} and click continue', async ({ pages }, orderDate: string) => {
  await pages.groOrderPlacementDatePage.complete(orderDate);
});

When('I enter full name and click continue', async ({ pages }) => {
  await pages.groContactFullNamePage.complete(c.FULL_NAME);
});

When('I complete the enquiry complaint page details and click continue', async ({ pages }) => {
  await pages.groEnquiryOrComplaintDetailsPage.completeValidationComplaintPath('complaint', c.COMPLAINT_DETAILS);
});

When('I click the {string} button for GRO', async ({ pages }, back: string) => {
  await pages.basePage.clickBackLink(back);
});

When('I enter email address {string} and click continue', async ({ pages }, email: string) => {
  await pages.groEmailAddressPage.complete(email);
});

When('I confirm email address entered is correct and click continue', async ({ pages }) => {
  await pages.groEmailAddressConfirmationPage.complete('Yes');
});

When('I enter country {string} and click continue', async ({ pages }, country: string) => {
  await pages.groAddressCountryPage.complete(country);
});