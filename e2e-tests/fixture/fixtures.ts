import { test as base } from 'playwright-bdd';
import { basePage } from '../pages/base-page';
import { groOrderEnquiryStartPage } from '../pages/gro-order-enquiry-startpage';
import { groOrderTypeSelectionPage } from '../pages/gro-order-type-selectionpage';
import { groContactReasonSelectionPage } from '../pages/gro-contact-reason-selectionpage';
import { groEnquiryOrComplaintDetailsPage } from '../pages/gro-enquiry-or-complaint-detailspage';
import { groCertificateTypeSelectionPage } from '../pages/gro-certificate-type-selectionpage';
import { groCertificateNamePage } from '../pages/gro-certificate-namepage';
import { groCertificatePartyNamesPage } from '../pages/gro-certificate-party-namespage';
import { groAdditionalInformationPage } from '../pages/gro-additional-informationpage';
import { groOrderPlacementMethodPage } from '../pages/gro-order-placement-methodpage';
import { groPaidServicePage } from '../pages/gro-paid-servicepage';
import { groOrderPlacementDatePage } from '../pages/gro-order-placement-datepage';
import { groContactFullNamePage } from '../pages/gro-contact-full-namepage';
import { groEmailAddressPage } from '../pages/gro-email-addresspage';
import { groEmailAddressConfirmationPage } from '../pages/gro-email-address-confirmationpage';
import { groAddressCountryPage } from '../pages/gro-address-countrypage';
import { groUkAddressDetailsPage } from '../pages/gro-uk-address-detailspage';
import { groInternationalAddressDetailsPage } from '../pages/gro-international-address-detailspage';
import { groCheckYourAnswersPage } from '../pages/gro-check-your-answerspage';
import { groEnquirySubmissionConfirmationPage } from '../pages/gro-enquiry-submission-confirmationpage';

export type Pages = {
  basePage: basePage;
  groOrderEnquiryStartPage: groOrderEnquiryStartPage;
  groOrderTypeSelectionPage: groOrderTypeSelectionPage;
  groContactReasonSelectionPage: groContactReasonSelectionPage;
  groEnquiryOrComplaintDetailsPage: groEnquiryOrComplaintDetailsPage;
  groCertificateTypeSelectionPage: groCertificateTypeSelectionPage;
  groCertificateNamePage: groCertificateNamePage;
  groCertificatePartyNamesPage: groCertificatePartyNamesPage;
  groAdditionalInformationPage: groAdditionalInformationPage;
  groOrderPlacementMethodPage: groOrderPlacementMethodPage;
  groPaidServicePage: groPaidServicePage;
  groOrderPlacementDatePage: groOrderPlacementDatePage;
  groContactFullNamePage: groContactFullNamePage;
  groEmailAddressPage: groEmailAddressPage;
  groEmailAddressConfirmationPage: groEmailAddressConfirmationPage;
  groAddressCountryPage: groAddressCountryPage;
  groUkAddressDetailsPage: groUkAddressDetailsPage;
  groInternationalAddressDetailsPage: groInternationalAddressDetailsPage;
  groCheckYourAnswersPage: groCheckYourAnswersPage;
  groEnquirySubmissionConfirmationPage: groEnquirySubmissionConfirmationPage;
};

export const test = base.extend<{ pages: Pages }>({
  pages: async ({ page }, use) => {
    await use({
      basePage: new basePage(page),
      groOrderEnquiryStartPage: new groOrderEnquiryStartPage(page),
      groOrderTypeSelectionPage: new groOrderTypeSelectionPage(page),
      groContactReasonSelectionPage: new groContactReasonSelectionPage(page),
      groEnquiryOrComplaintDetailsPage: new groEnquiryOrComplaintDetailsPage(page),
      groCertificateTypeSelectionPage: new groCertificateTypeSelectionPage(page),
      groCertificateNamePage: new groCertificateNamePage(page),
      groCertificatePartyNamesPage: new groCertificatePartyNamesPage(page),
      groAdditionalInformationPage: new groAdditionalInformationPage(page),
      groOrderPlacementMethodPage: new groOrderPlacementMethodPage(page),
      groPaidServicePage: new groPaidServicePage(page),
      groOrderPlacementDatePage: new groOrderPlacementDatePage(page),
      groContactFullNamePage: new groContactFullNamePage(page),
      groEmailAddressPage: new groEmailAddressPage(page),
      groEmailAddressConfirmationPage: new groEmailAddressConfirmationPage(page),
      groAddressCountryPage: new groAddressCountryPage(page),
      groUkAddressDetailsPage: new groUkAddressDetailsPage(page),
      groInternationalAddressDetailsPage: new groInternationalAddressDetailsPage(page),
      groCheckYourAnswersPage: new groCheckYourAnswersPage(page),
      groEnquirySubmissionConfirmationPage: new groEnquirySubmissionConfirmationPage(page),
    });
  },
});

export const expect = test.expect;
