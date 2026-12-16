import { expect } from '@playwright/test'
import { BasePage } from './BasePage.js'
import { RegisterOwnerElements } from '../elements/RegisterOwnerElements.js'
import { API_ENDPOINTS, HTTP_STATUS } from '../constants/apiConfig.js'

export class RegisterOwnerPage extends BasePage {
  constructor(page) {
    super(page)
    this.el = new RegisterOwnerElements(page)
  }

  async open() {
    await this.gotoHome()
    await this.navigateToRegisterOwner()
  }

  async createOwner(owner) {
    const responsePromise = this.page.waitForResponse(
      res => res.url().includes(API_ENDPOINTS.OWNERS) && res.request().method() === 'POST'
    )

    await this.el.firstNameInput.fill(owner.firstName)
    await this.el.lastNameInput.fill(owner.lastName)
    await this.el.addressInput.fill(owner.address)
    await this.el.cityInput.fill(owner.city)
    await this.el.telephoneInput.fill(owner.telephone)
    await this.el.submitButton.click()

    const res = await responsePromise
    expect(HTTP_STATUS.CREATED_SUCCESS).toContain(res.status())
  }
}