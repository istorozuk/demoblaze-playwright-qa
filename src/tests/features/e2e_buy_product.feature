@E2E
Feature: Add to cart a product and buy it 
  
  Scenario Outline: Validate the correct purchase of a product 
    Given The user visits Demoblaze page
    And The user clicks on the "Log in" button
    When The user enters the username "test"
    And The user enters the password "test"
    And The user clicks on the "Log in" button to submit
    Then The user is logged in successfully
    Given The user selects the category "<category>"
    And The user selects the product "<product>"
    When The user adds the product to the cart
    And The user goes to the cart
    Then The user verifies that the product "<product>" is in the cart
    When The user proceeds to place the order
    And The user enters the name "<name>"
    And The user enters the country "<country>"
    And The user enters the city "<city>"
    And The user enters the credit card "<credit card>"
    And The user enters the month "<month>" and year "<year>"
    And The user confirms the purchase
    Then The user verifies that the purchase was successful
    Given The user clicks on the "Log out" button
    Then The user is logged out successfully

  Examples:
    | category | product          | name            | country  | city      | credit card         | month | year |
    | Phones   | Samsung galaxy s6| John Smith      | USA      | New York  | 1234 5678 9012 3456 | 12    | 2030 |
    | Monitors | Apple monitor 24 | Bob Williams    | UK       | London    | 9876 5432 1098 7654 | 05    | 2029 |