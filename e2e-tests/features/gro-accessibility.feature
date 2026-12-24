@GROAccessibilityTest
Feature: GRO - Accessibility
  # Checks every page reached in these valid GRO journeys against WCAG 2 A and AA.
  # Validation-error states are not covered by these scenarios.

  Scenario: Accessibility - Order not received for a birth certificate with an international address
    Given I visit the General Register Office page
    # Which type of order are you contacting us about?
    Then the "Which type of order are you contacting us about?" page should have no accessibility violations
    When I complete the "Which type of order are you contacting us about?" page with valid answers by selecting "Certificate order" and continue
    # What would you like to contact us about?
    Then the "What would you like to contact us about?" page should have no accessibility violations
    When I complete the "What would you like to contact us about?" page with valid answers by selecting "Order not received" and continue
    # What type of certificate did you order?
    Then the "What type of certificate did you order?" page should have no accessibility violations
    When I complete the "What type of certificate did you order?" page with valid answers by selecting "Birth" and continue
    # Whose name, including any middle names, is on the certificate you ordered?
    Then the "Whose name, including any middle names, is on the certificate you ordered?" page should have no accessibility violations
    When I complete the certificate name page with label "Whose name, including any middle names, is on the certificate you ordered?" and name "HOF TEST" and continue
    # Additional information
    Then the "Additional information" page should have no accessibility violations
    When I complete additional information with names "", details "Missed delivery date", previous contact "Yes" and continue
    # How did you place your order?
    Then the "How did you place your order?" page should have no accessibility violations
    When I complete the order placement method with method "Online", online order number "COL123456/2018", telephone order number "12345-2" and continue
    # Which service did you pay for?
    Then the "Which service did you pay for?" page should have no accessibility violations
    When I select the paid service "Standard" and continue
    # When did you place your order?
    Then the "When did you place your order?" page should have no accessibility violations
    When I enter the order date "22/04/2023" and continue
    # What is your full name?
    Then the "What is your full name?" page should have no accessibility violations
    When I enter the contact full name "HOF TEST" and continue
    # What is your email address?
    Then the "What is your email address?" page should have no accessibility violations
    When I enter the contact email address "SAS-HOF-EMAIL" and continue
    # Is the email address you entered correct?
    Then the "Is the email address you entered correct?" page should have no accessibility violations
    When I confirm the contact email is correct with answer "Yes" and continue
    # What country is your address located?
    Then the "What country is your address located?" page should have no accessibility violations
    When I complete the "What country is your address located?" page with valid answers by selecting "Haiti" and continue
    # Enter your address in Haiti
    Then the "Enter your address in Haiti" page should have no accessibility violations
    When I enter the address in "Haiti" as "49, Sydenham road, Croydon, Surrey, CR0 2EU" and continue
    # Is the information you have given us correct?
    Then the "Is the information you have given us correct?" page should have no accessibility violations
    When I submit the completed GRO questionnaire
    # Thank you for contacting the General Register Office
    Then the "Thank you for contacting the General Register Office" page should have no accessibility violations
#
#--------------------------------------------------------------------------------------------------------------------------------------------------
#--------------------------------------------------------------------------------------------------------------------------------------------------
#
  Scenario: Accessibility - Other issues and feedback for a marriage certificate with a UK address
    Given I visit the General Register Office page
    # Which type of order are you contacting us about?
    Then the "Which type of order are you contacting us about?" page should have no accessibility violations
    When I complete the "Which type of order are you contacting us about?" page with valid answers by selecting "Certificate order" and continue
    # What would you like to contact us about?
    Then the "What would you like to contact us about?" page should have no accessibility violations
    When I complete the "What would you like to contact us about?" page with valid answers by selecting "Other issues and feedback" and continue
    # Provide details of your enquiry / complaint
    Then the "Provide details of your enquiry / complaint" page should have no accessibility violations
    When I complete the enquiry details with type "enquiry", text "Missed delivery date", existing order "Yes", previous contact "No" and continue
    # What type of certificate did you order?
    Then the "What type of certificate did you order?" page should have no accessibility violations
    When I complete the "What type of certificate did you order?" page with valid answers by selecting "Marriage" and continue
    # Tell us the full names of party one on the certificate you requested
    Then the "Tell us the full names of party one on the certificate you requested" page should have no accessibility violations
    When I complete party names with party one "PartyOne Name1" and party two "PartyTwo Name2" and continue
    # How did you place your order?
    Then the "How did you place your order?" page should have no accessibility violations
    When I complete the order placement method with method "Online", online order number "COL123456/2018", telephone order number "12345-2" and continue
    # Which service did you pay for?
    Then the "Which service did you pay for?" page should have no accessibility violations
    When I select the paid service "Standard" and continue
    # When did you place your order?
    Then the "When did you place your order?" page should have no accessibility violations
    When I enter the order date "22/04/2023" and continue
    # What is your full name?
    Then the "What is your full name?" page should have no accessibility violations
    When I enter the contact full name "HOF TEST" and continue
    # What is your email address?
    Then the "What is your email address?" page should have no accessibility violations
    When I enter the contact email address "SAS-HOF-EMAIL" and continue
    # Is the email address you entered correct?
    Then the "Is the email address you entered correct?" page should have no accessibility violations
    When I confirm the contact email is correct with answer "Yes" and continue
    # What country is your address located?
    Then the "What country is your address located?" page should have no accessibility violations
    When I complete the "What country is your address located?" page with valid answers by selecting "United Kingdom" and continue
    # What is your address?
    Then the "What is your address?" page should have no accessibility violations
    When I complete the UK address with building and street "49 Sydenham road", address line 2 "Croydon", town or city "Surrey", county "Surrey", postcode "CR0 2EU" and continue
    # Is the information you have given us correct?
    Then the "Is the information you have given us correct?" page should have no accessibility violations
    When I submit the completed GRO questionnaire
    # Thank you for contacting the General Register Office
    Then the "Thank you for contacting the General Register Office" page should have no accessibility violations
