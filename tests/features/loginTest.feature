Feature: Check if the login is succesful
  As a user,
  I want to provide valid credentials
  So that I can see the success message displayed on the page.

  Background:
    Given I am on login page

@regression
  Scenario: Login to the page and see the success message
    When I enter "student" and "Password123"
    And the user clicks the submit button
    Then I should see the message "Congratulations student. You successfully logged in!"
@functional
  Scenario Outline: Login is rejected for bad input
    When I enter "<username>" and "<password>"
    And the user clicks the submit button
    Then I should see the error "<message>"

    Examples:
      | username        | password | message                    |
      | student         | wrong    | Your password is invalid!  |
      | not-a-username  | anything | Your username is invalid!  |
