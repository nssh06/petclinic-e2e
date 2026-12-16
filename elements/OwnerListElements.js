import { BaseElements } from './BaseElements.js'

export class OwnerListElements extends BaseElements {
  get heading() {
    return this.page.getByRole('heading', { name: 'Owners' })
  }

  get searchInput() {
    return this.page.getByLabel('Last name')
  }

  get tableRows() {
    return this.page.locator('table tbody tr')
  }

  ownerLink(fullName) {
    return this.page.getByRole('link', { name: fullName })
  }
}