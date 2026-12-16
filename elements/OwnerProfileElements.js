import { BaseElements } from './BaseElements.js'

export class OwnerProfileElements extends BaseElements {
  get ownerInfoSection() {
    return this.page.locator('table').first()
  }

  get petsSection() {
    return this.page.locator('table').nth(1)
  }

  get editOwnerLink() {
    return this.page.locator('a, button').filter({ hasText: /edit owner/i })
  }

  get cityInput() {
    return this.page.getByLabel('City')
  }

  get addressInput() {
    return this.page.getByLabel('Address')
  }

  get updateOwnerButton() {
    return this.page.getByRole('button', { name: 'Update Owner' })
  }

  get addNewPetLink() {
    return this.page.locator('a, button').filter({ hasText: /add new pet/i })
  }

  get petNameInput() {
    return this.page.getByLabel('Name')
  }

  get petBirthDateInput() {
    return this.page.getByLabel('Birth Date')
  }

  get petTypeSelect() {
    return this.page.getByLabel('Type')
  }

  get savePetButton() {
    return this.page.getByRole('button', { name: /add pet|save|submit/i })
  }
}