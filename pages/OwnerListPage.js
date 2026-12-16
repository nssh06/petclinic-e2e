import { expect } from '@playwright/test'
import { BasePage } from './BasePage.js'
import { OwnerListElements } from '../elements/OwnerListElements.js'
import { API_ENDPOINTS, HTTP_STATUS } from '../constants/apiConfig.js'

export class OwnerListPage extends BasePage {
  constructor(page) {
    super(page)
    this.el = new OwnerListElements(page)
  }

  get heading() {
    return this.el.heading
  }

  get tableRows() {
    return this.el.tableRows
  }

  ownerLink(fullName) {
    return this.el.ownerLink(fullName)
  }

  async open() {
    const responsePromise = this.page.waitForResponse(
      res => res.url().includes(API_ENDPOINTS.OWNERS) && res.request().method() === 'GET'
    )

    await this.gotoHome()
    await this.navigateToAllOwners()

    const res = await responsePromise
    expect(res.status()).toBe(HTTP_STATUS.OK)
  }

  async searchByLastName(lastName) {
    await this.el.searchInput.fill(lastName)
  }

  async verifySingleOwnerFound(fullName) {
    await expect(this.el.tableRows).toHaveCount(1)
    await expect(this.el.tableRows.first()).toContainText(fullName)
  }

  async openProfile(fullName) {
    await this.el.ownerLink(fullName).click()
  }
}