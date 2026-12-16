export function generateCustomerData() {
    const timestamp = Date.now()
    return {
        owner: {
            firstName: 'Nikita',
            lastName: `Customer${timestamp}`,
            address: '42 Microservice St',
            city: 'Warsaw',
            telephone: '123455663',
        },
        updatedOwner: {
            city: 'Krakow',
            address: '12 Updated St',
        },
        pet: {
            name: 'Rex',
            birthDate: '2025-03-11',
            type: 'dog',
        }
    }
}