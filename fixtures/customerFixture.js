import { test as base } from '@playwright/test'
import { generateCustomerData } from '../test-data/customerFactory.js'
import { API_ENDPOINTS } from '../constants/apiConfig.js'

export const test = base.extend({
  createdOwner: async ({ request }, use) => {
    const data = generateCustomerData()
    const res = await request.post(API_ENDPOINTS.OWNERS, { data: data.owner })
    const saved = await res.json()

    await use({
      ...data,
      id: saved.id,
      fullName: `${data.owner.firstName} ${data.owner.lastName}`
    })
  }
})

export { expect } from '@playwright/test'