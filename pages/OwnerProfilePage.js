import { expect } from '@playwright/test'
import { BasePage } from './BasePage.js'
import { OwnerProfileElements } from '../elements/OwnerProfileElements.js'
import { API_ENDPOINTS, HTTP_STATUS } from '../constants/apiConfig.js'

export class OwnerProfilePage extends BasePage {
  constructor(page) {
    super(page)
    this.el = new OwnerProfileElements(page)
  }

  get ownerInfo() {
    return this.el.ownerInfoSection
  }

  get petsInfo() {
    return this.el.petsSection
  }

  async editOwner(ownerData) {
    await this.el.editOwnerLink.click()

    const responsePromise = this.page.waitForResponse(
      res => res.url().includes(`${API_ENDPOINTS.OWNERS}/`) && res.request().method() === 'PUT'
    )

    await this.el.cityInput.fill(ownerData.city)
    await this.el.addressInput.fill(ownerData.address)
    await this.el.updateOwnerButton.click()

    const res = await responsePromise
    expect(HTTP_STATUS.UPDATED_SUCCESS).toContain(res.status())
  }

  async addPet(pet) {
    await this.el.addNewPetLink.click()

    const responsePromise = this.page.waitForResponse(
      res => res.url().includes(API_ENDPOINTS.PETS) && res.request().method() === 'POST'
    )

    await this.el.petNameInput.fill(pet.name)
    await this.el.petBirthDateInput.fill(pet.birthDate)
    await this.el.petTypeSelect.selectOption({ label: pet.type })
    await this.el.savePetButton.click()

    const res = await responsePromise
    expect(HTTP_STATUS.CREATED_SUCCESS).toContain(res.status())
  }
}