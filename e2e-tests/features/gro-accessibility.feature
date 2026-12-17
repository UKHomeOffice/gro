@GRORegressionTest @GROAccessibilityTest
Feature: GRO - Accessibility
  # Scans every page in the journey, including validation error states, against WCAG 2 A and AA.
  # Violations are recorded as soft assertions so all pages are checked in a single run.

  Scenario: Accessibility check on every page of the GRO journey 1
    Given I visit the General Register Office page
    Then the "Which type of order are you contacting us about?" page should have no accessibility violations
    When I continue from the "Which type of order are you contacting us about?" page
    Then the "What would you like to contact us about?" page should have no accessibility violations
    When I continue from the "What would you like to contact us about?" page by selecting "Order not received"
    Then the "What type of certificate did you order?" page should have no accessibility violations
    When I continue from the "What type of certificate did you order?" page by selecting "Birth"
    Then the "Whose name, including any middle names, is on the certificate you ordered?" page should have no accessibility violations
    When I continue from the "Whose name, including any middle names, is on the certificate you ordered?" page
    Then the "Additional information" page should have no accessibility violations
    When I continue from the "Additional information" page
    Then the "How did you place your order?" page should have no accessibility violations
    When I continue from the "How did you place your order?" page
    Then the "Which service did you pay for?" page should have no accessibility violations
    When I continue from the "Which service did you pay for?" page
    Then the "When did you place your order?" page should have no accessibility violations
    When I continue from the "When did you place your order?" page
    Then the "What is your full name?" page should have no accessibility violations
    When I continue from the "What is your full name?" page
    Then the "What is your email address?" page should have no accessibility violations
    When I continue from the "What is your email address?" page
    Then the "Is the email address you entered correct?" page should have no accessibility violations
    When I continue from the "Is the email address you entered correct?" page
    Then the "What country is your address located?" page should have no accessibility violations
    When I continue from the "What country is your address located?" page by selecting "Haiti"
    Then the "Enter your address in Haiti" page should have no accessibility violations
    When I continue from the "Enter your address in Haiti" page
    Then the "Is the information you have given us correct?" page should have no accessibility violations
    When I continue from the "Is the information you have given us correct?" page
    Then the "Thank you for contacting the General Register Office" page should have no accessibility violations



	  # This test covers the accessibility checks for 3 additional pages not covered in the above/previous scenario:
	  # *Provide details of your enquiry / complaint
	  # *Tell us the full names of party one on the certificate you requested
	  # *What is your address?
  Scenario: Accessibility check on every page of the GRO journey 2
    Given I visit the General Register Office page
    Then the "Which type of order are you contacting us about?" page should have no accessibility violations
    When I continue from the "Which type of order are you contacting us about?" page
    Then the "What would you like to contact us about?" page should have no accessibility violations
    When I continue from the "What would you like to contact us about?" page by selecting "Other issues and feedback"
    Then the "Provide details of your enquiry / complaint" page should have no accessibility violations
    When I continue from the "Provide details of your enquiry / complaint" page
    Then the "What type of certificate did you order?" page should have no accessibility violations
    When I continue from the "What type of certificate did you order?" page by selecting "Marriage"
    Then the "Tell us the full names of party one on the certificate you requested" page should have no accessibility violations
    When I continue from the "Tell us the full names of party one on the certificate you requested" page
    Then the "How did you place your order?" page should have no accessibility violations
    When I continue from the "How did you place your order?" page
    Then the "Which service did you pay for?" page should have no accessibility violations
    When I continue from the "Which service did you pay for?" page
    Then the "When did you place your order?" page should have no accessibility violations
    When I continue from the "When did you place your order?" page
    Then the "What is your full name?" page should have no accessibility violations
    When I continue from the "What is your full name?" page
    Then the "What is your email address?" page should have no accessibility violations
    When I continue from the "What is your email address?" page
    Then the "Is the email address you entered correct?" page should have no accessibility violations
    When I continue from the "Is the email address you entered correct?" page
    Then the "What country is your address located?" page should have no accessibility violations
    When I continue from the "What country is your address located?" page by selecting "United Kingdom"
    Then the "What is your address?" page should have no accessibility violations
    When I continue from the "What is your address?" page
    Then the "Is the information you have given us correct?" page should have no accessibility violations
    When I continue from the "Is the information you have given us correct?" page
    Then the "Thank you for contacting the General Register Office" page should have no accessibility violations