@GROAccessibilityTest
Feature: GRO - Accessibility
  # Scans every page in the journey, including validation error states, against WCAG 2 A and AA.
  # Violations are recorded as soft assertions so all pages are checked in a single run.

  Scenario: Accessibility check on every page of the GRO journey 1
    Given I visit the General Register Office page
    Then the "Which type of order are you contacting us about?" page should have no accessibility violations
    When I complete the "Which type of order are you contacting us about?" page with valid answers and continue
    Then the "What would you like to contact us about?" page should have no accessibility violations
    When I complete the "What would you like to contact us about?" page with valid answers by selecting "Order not received" and continue
    Then the "What type of certificate did you order?" page should have no accessibility violations
    When I complete the "What type of certificate did you order?" page with valid answers by selecting "Birth" and continue
    Then the "Whose name, including any middle names, is on the certificate you ordered?" page should have no accessibility violations
    When I complete the "Whose name, including any middle names, is on the certificate you ordered?" page with valid answers and continue
    Then the "Additional information" page should have no accessibility violations
    When I complete the "Additional information" page with valid answers and continue
    Then the "How did you place your order?" page should have no accessibility violations
    When I complete the "How did you place your order?" page with valid answers and continue
    Then the "Which service did you pay for?" page should have no accessibility violations
    When I complete the "Which service did you pay for?" page with valid answers and continue
    Then the "When did you place your order?" page should have no accessibility violations
    When I complete the "When did you place your order?" page with valid answers and continue
    Then the "What is your full name?" page should have no accessibility violations
    When I complete the "What is your full name?" page with valid answers and continue
    Then the "What is your email address?" page should have no accessibility violations
    When I complete the "What is your email address?" page with valid answers and continue
    Then the "Is the email address you entered correct?" page should have no accessibility violations
    When I complete the "Is the email address you entered correct?" page with valid answers and continue
    Then the "What country is your address located?" page should have no accessibility violations
    When I complete the "What country is your address located?" page with valid answers by selecting "Haiti" and continue
    Then the "Enter your address in Haiti" page should have no accessibility violations
    When I complete the "Enter your address in Haiti" page with valid answers and continue
    Then the "Is the information you have given us correct?" page should have no accessibility violations
    When I complete the "Is the information you have given us correct?" page with valid answers and continue
    Then the "Thank you for contacting the General Register Office" page should have no accessibility violations



	  # This test covers the accessibility checks for 3 additional pages not covered in the above/previous scenario:
	  # *Provide details of your enquiry / complaint
	  # *Tell us the full names of party one on the certificate you requested
	  # *What is your address?
  Scenario: Accessibility check on every page of the GRO journey 2
    Given I visit the General Register Office page
    Then the "Which type of order are you contacting us about?" page should have no accessibility violations
    When I complete the "Which type of order are you contacting us about?" page with valid answers and continue
    Then the "What would you like to contact us about?" page should have no accessibility violations
    When I complete the "What would you like to contact us about?" page with valid answers by selecting "Other issues and feedback" and continue
    Then the "Provide details of your enquiry / complaint" page should have no accessibility violations
    When I complete the "Provide details of your enquiry / complaint" page with valid answers and continue
    Then the "What type of certificate did you order?" page should have no accessibility violations
    When I complete the "What type of certificate did you order?" page with valid answers by selecting "Marriage" and continue
    Then the "Tell us the full names of party one on the certificate you requested" page should have no accessibility violations
    When I complete the "Tell us the full names of party one on the certificate you requested" page with valid answers and continue
    Then the "How did you place your order?" page should have no accessibility violations
    When I complete the "How did you place your order?" page with valid answers and continue
    Then the "Which service did you pay for?" page should have no accessibility violations
    When I complete the "Which service did you pay for?" page with valid answers and continue
    Then the "When did you place your order?" page should have no accessibility violations
    When I complete the "When did you place your order?" page with valid answers and continue
    Then the "What is your full name?" page should have no accessibility violations
    When I complete the "What is your full name?" page with valid answers and continue
    Then the "What is your email address?" page should have no accessibility violations
    When I complete the "What is your email address?" page with valid answers and continue
    Then the "Is the email address you entered correct?" page should have no accessibility violations
    When I complete the "Is the email address you entered correct?" page with valid answers and continue
    Then the "What country is your address located?" page should have no accessibility violations
    When I complete the "What country is your address located?" page with valid answers by selecting "United Kingdom" and continue
    Then the "What is your address?" page should have no accessibility violations
    When I complete the "What is your address?" page with valid answers and continue
    Then the "Is the information you have given us correct?" page should have no accessibility violations
    When I complete the "Is the information you have given us correct?" page with valid answers and continue
    Then the "Thank you for contacting the General Register Office" page should have no accessibility violations