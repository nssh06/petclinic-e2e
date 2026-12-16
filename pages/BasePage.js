import { BaseElements } from '../elements/BaseElements.js'

export class BasePage {
  constructor(page) {
    this.page = page
    this.el = new BaseElements(page)
  }

  async gotoHome() {
    await this.page.goto('/')
  }

  async navigateToAllOwners() {
    await this.el.allOwnersLink.click()
  }

  async navigateToRegisterOwner() {
    await this.el.registerOwnerLink.click()
  }
}