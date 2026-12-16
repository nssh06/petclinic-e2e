import { test, expect } from '../fixtures/customerFixture.js'
import { OwnerListPage } from '../pages/OwnerListPage.js'
import { RegisterOwnerPage } from '../pages/RegisterOwnerPage.js'
import { OwnerProfilePage } from '../pages/OwnerProfilePage.js'
import { generateCustomerData } from '../test-data/customerFactory.js'

test.describe('customers-service - Smoke Suite', () => {
  test('TC-01: Получение списка всех владельцев', async ({ page }) => {
    const ownersPage = new OwnerListPage(page)
    await ownersPage.open()

    await expect(ownersPage.heading).toBeVisible()
    await expect(ownersPage.tableRows.first()).toBeVisible()
  })

  test('TC-02: Регистрация нового владельца с валидными данными', async ({ page }) => {
    const data = generateCustomerData()
    const fullName = `${data.owner.firstName} ${data.owner.lastName}`
    const registerPage = new RegisterOwnerPage(page)
    const ownersPage = new OwnerListPage(page)

    await registerPage.open()
    await registerPage.createOwner(data.owner)

    await expect(ownersPage.ownerLink(fullName)).toBeVisible()
  })

  test('TC-03: Поиск владельца в реестре по фамилии', async ({ page, createdOwner }) => {
    const ownersPage = new OwnerListPage(page)

    await ownersPage.open()
    await ownersPage.searchByLastName(createdOwner.owner.lastName)

    await ownersPage.verifySingleOwnerFound(createdOwner.fullName)
  })

  test('TC-04: Редактирование контактных данных владельца', async ({ page, createdOwner }) => {
    const ownersPage = new OwnerListPage(page)
    const profilePage = new OwnerProfilePage(page)

    await ownersPage.open()
    await ownersPage.openProfile(createdOwner.fullName)
    await profilePage.editOwner(createdOwner.updatedOwner)

    await expect(profilePage.ownerInfo).toContainText(createdOwner.updatedOwner.city)
    await expect(profilePage.ownerInfo).toContainText(createdOwner.updatedOwner.address)
  })

  test('TC-05: Добавление питомца владельцу', async ({ page, createdOwner }) => {
    const ownersPage = new OwnerListPage(page)
    const profilePage = new OwnerProfilePage(page)

    await ownersPage.open()
    await ownersPage.openProfile(createdOwner.fullName)
    await profilePage.addPet(createdOwner.pet)

    await expect(profilePage.petsInfo).toContainText(createdOwner.pet.name)
  })
})