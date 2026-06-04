import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../utils/Custom-world";
import CoworkingPage from "../pages/CoworkingPage";
import { expect } from "@playwright/test";

let initialSeats: number;

Given('I am on the coworking reservation website', async function (this: CustomWorld) {
  await this.page!.goto(this.parameters.appurl);
});

When('I select the openspace area', async function (this: CustomWorld) {
  await new CoworkingPage(this.page!).selectOpenSpace();
});

When('I select the private lounge office', async function (this: CustomWorld) {
  await new CoworkingPage(this.page!).selectPrivateOffice();
});

When('I select a meeting room', async function (this: CustomWorld) {
  await new CoworkingPage(this.page!).selectMeetingRoom();
});

When('I choose the reservation date {string}', async function (this: CustomWorld, date: string) {
  await new CoworkingPage(this.page!).chooseDate(date);
});

When('I choose a date within the next 15 days', async function (this: CustomWorld) {
  const date = new Date();
  date.setDate(date.getDate() + 10);
  await new CoworkingPage(this.page!).chooseDate(date.toISOString().split('T')[0]);
});

When('I reserve one seat from {string} to {string}', async function (this: CustomWorld, start: string, end: string) {
  await new CoworkingPage(this.page!).reserveFromTo(start, end);
});

When('I save the number of available seats', async function (this: CustomWorld) {
  initialSeats = await new CoworkingPage(this.page!).getAvailableSeats();
});

Then('the total price should be equal to the daily openspace price', async function (this: CustomWorld) {
  await new CoworkingPage(this.page!).verifyCappedPrice();
});

Then('the number of available seats should decrease by 1', async function (this: CustomWorld) {
  const currentSeats = await new CoworkingPage(this.page!).getAvailableSeats();
  expect(currentSeats).toBe(initialSeats - 1);
});

Then('the reservation should be allowed', async function (this: CustomWorld) {
  await new CoworkingPage(this.page!).verifyReservationConfirmed();
});

Then('both reservations should be confirmed', async function (this: CustomWorld) {
  await new CoworkingPage(this.page!).verifyReservationConfirmed();
});
