@sanity
Feature: Login to SmartBear WebOrders
  Scenario Outline: Successful login with valid credentials
    Given I am on the login page
    When I login with username "<username>" and password "<password>"
    Then I should see a "Logout" link

  Examples:
    | username | password |
    | Tester   | test     |
    | Tester    | test |
    | Tester    | test |