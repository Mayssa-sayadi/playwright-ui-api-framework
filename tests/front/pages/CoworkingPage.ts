import { Page, expect } from '@playwright/test';
import BaseAction from '../utils/basePage';
import { LOCATORS } from '../locators/CoworkingLocators';

export default class CoworkingPage extends BaseAction {

  constructor(page: Page) {
    super(page);
  }

  async selectOpenSpace() {
    await this.clickElements(LOCATORS.openspaceButton);
  }

  async selectPrivateOffice() {
    await this.clickElements(LOCATORS.privateOfficeButton);
  }

  async selectMeetingRoom() {
    await this.clickElements(LOCATORS.meetingRoomButton);
  }

  async chooseDate(date: string) {
    await this.fillText(LOCATORS.datePicker, date);
  }

  async reserveFromTo(start: string, end: string) {
    await this.fillText(LOCATORS.startTime, start);
    await this.fillText(LOCATORS.endTime, end);
    await this.clickElements(LOCATORS.reserveButton);
  }

  async getAvailableSeats(): Promise<number> {
    return Number(await this.page.textContent(LOCATORS.availableSeats));
  }

  async getTotalPrice(): Promise<number> {
    return Number(await this.page.textContent(LOCATORS.totalPrice));
  }

  async getDailyPrice(): Promise<number> {
    return Number(await this.page.textContent(LOCATORS.dailyPrice));
  }

  async verifyCappedPrice() {
    expect(await this.getTotalPrice()).toEqual(await this.getDailyPrice());
  }

  async verifyReservationConfirmed() {
    await this.page.waitForSelector(LOCATORS.confirmationMessage);
  }
}
