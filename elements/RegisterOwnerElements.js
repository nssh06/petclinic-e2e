import { BaseElements } from './BaseElements.js'

export class RegisterOwnerElements extends BaseElements {
  get firstNameInput() {
    return this.page.getByLabel('First name')
  }

  get lastNameInput() {
    return this.page.getByLabel('Last name')
  }

  get addressInput() {
    return this.page.getByLabel('Address')
  }

  get cityInput() {
    return this.page.getByLabel('City')
  }

  get telephoneInput() {
    return this.page.getByLabel('Telephone')
  }

  get submitButton() {
    return this.page.getByRole('button', { name: 'Submit' })
  }
}