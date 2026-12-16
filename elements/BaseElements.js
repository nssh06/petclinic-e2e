export class BaseElements {
  constructor(page) {
    this.page = page
  }

  get allOwnersLink() {
    return this.page.getByRole('link', { name: /find owners/i })
  }

  get registerOwnerLink() {
    return this.page.getByRole('link', { name: /register owner/i })
  }
}