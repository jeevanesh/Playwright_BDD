Feature: Login to SmartBear WebOrders

@smoke
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I login with username "Tester" and password "test"
    Then I should see a "Logout" link