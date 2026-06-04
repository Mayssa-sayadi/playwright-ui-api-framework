Feature: Coworking space reservation

  Background:
    Given I am on the coworking reservation website

  Scenario: Reserve an openspace seat for more than 8 hours with capped price
    When I select the openspace area
    And I choose the reservation date "2025-03-20"
    And I reserve one seat from "07:00" to "15:00"
    Then the total price should be equal to the daily openspace price

  Scenario: Reserve the same openspace twice and verify availability decreases
    When I select the openspace area
    And I choose the reservation date "2025-03-21"
    And I save the number of available seats
    And I reserve one seat from "09:00" to "17:00"
    Then the number of available seats should decrease by 1

  Scenario: Reserve private lounge office within the next 15 days
    When I select the private lounge office
    And I choose a date within the next 15 days
    Then the reservation should be allowed

  Scenario: Reserve meeting room twice on the same day
    When I select a meeting room
    And I choose the reservation date "2025-03-22"
    And I reserve the room from "07:00" to "12:00"
    And I reserve the room again from "13:00" to "16:00"
    Then both reservations should be confirmed
