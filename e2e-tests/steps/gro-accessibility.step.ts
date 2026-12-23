import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';

const { When, Then } = createBdd(test);

type YesNo = 'Yes' | 'No';
type EnquiryKind = 'complaint' | 'enquiry';
type OrderMethod = 'Online' | 'Telephone' | 'Post';

Then('the {string} page should have no accessibility violations', async ({ pages }, page: string) => {
  await pages.basePage.assertAccessibility();
});

function enquiryKind(value: string): EnquiryKind {
  if (value === 'complaint' || value === 'enquiry') return value;
  throw new Error(`Invalid enquiry type: ${value}`);
}

function yesNo(value: string): YesNo {
  if (value === 'Yes' || value === 'No') return value;
  throw new Error(`Invalid yes/no answer: ${value}`);
}

function orderMethod(value: string): OrderMethod {
  if (value === 'Online' || value === 'Telephone' || value === 'Post') return value;
  throw new Error(`Invalid order method: ${value}`);
}

When('I complete the enquiry details with type {string}, text {string}, existing order {string}, previous contact {string} and continue', async ({ pages }, kind: string, details: string, existingOrder: string, previousContact: string) => {
  await pages.groEnquiryOrComplaintDetailsPage.complete(enquiryKind(kind), details, yesNo(existingOrder), yesNo(previousContact));
});

When('I complete party names with party one {string} and party two {string} and continue', async ({ pages }, partyOneName: string, partyTwoName: string) => {
  await pages.groCertificatePartyNamesPage.complete(partyOneName, partyTwoName);
});

When('I complete the certificate name page with label {string} and name {string} and continue', async ({ pages }, label: string, name: string) => {
  await pages.groCertificateNamePage.complete(label, name);
});

When('I complete additional information with names {string}, details {string}, previous contact {string} and continue', async ({ pages }, names: string, details: string, previousContact: string) => {
  await pages.groAdditionalInformationPage.complete(names, details, yesNo(previousContact));
});

When('I complete the order placement method with method {string}, online order number {string}, telephone order number {string} and continue', async ({ pages }, method: string, onlineOrderNumber: string, telephoneOrderNumber: string) => {
  await pages.groOrderPlacementMethodPage.complete(orderMethod(method), onlineOrderNumber, telephoneOrderNumber);
});

When('I select the paid service {string} and continue', async ({ pages }, service: string) => {
  await pages.groPaidServicePage.complete(service);
});

When('I enter the order date {string} and continue', async ({ pages }, date: string) => {
  await pages.groOrderPlacementDatePage.complete(date);
});

When('I enter the contact full name {string} and continue', async ({ pages }, name: string) => {
  await pages.groContactFullNamePage.complete(name);
});

When('I enter the contact email address {string} and continue', async ({ pages }, email: string) => {
  email = process.env.SAS_HOF_EMAIL ?? '';
  if (!email) {
    throw new Error('Missing required environment variable: SAS_HOF_EMAIL');
  } 
  await pages.groEmailAddressPage.complete(email);
});

When('I confirm the contact email is correct with answer {string} and continue', async ({ pages }, answer: string) => {
  await pages.groEmailAddressConfirmationPage.complete(yesNo(answer));
});

When('I enter the address in {string} as {string} and continue', async ({ pages }, country: string, address: string) => {
  await pages.groInternationalAddressDetailsPage.complete(country, address);
});

When('I complete the UK address with building and street {string}, address line 2 {string}, town or city {string}, county {string}, postcode {string} and continue', async ({ pages }, addressLineOne: string, addressLineTwo: string, townOrCity: string, county: string, postcode: string) => {
  await pages.groUkAddressDetailsPage.complete({ addressLineOne, addressLineTwo, townOrCity, county, postcode });
});

When('I submit the completed GRO questionnaire', async ({ pages }) => {
  await pages.groCheckYourAnswersPage.submitQuestionnaire();
});


When('I complete the {string} page with valid answers by selecting {string} and continue', async ({ pages }, page: string, value: string) => {
  switch (page) {
    case "Which type of order are you contacting us about?":
      await pages.groOrderTypeSelectionPage.complete(value);
      break;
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