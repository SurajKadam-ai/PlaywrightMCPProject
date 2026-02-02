export const testData = {
    login: {
        validEmail: 'surajkadam@gmail.com',
        validPassword: 'Practice@123',
        invalidPassword: 'WrongPassword123'
    },
    products: {
        productName: 'ZARA COAT 3'
    },
    // Multiple products for parameterized testing with country data
    productsToTest: [
        { productName: 'ZARA COAT 3', quantity: 1, countryCode: 'IND', countryName: 'India' },
        { productName: 'ADIDAS ORIGINAL', quantity: 1, countryCode: 'BAH', countryName: 'Bahamas' },
        { productName: 'IPhone 13 Pro', quantity: 1, countryCode: 'AUS', countryName: 'Australia' }
    ],
    checkout: {
        country: 'India'
    },
    baseURL: 'https://rahulshettyacademy.com/client'
};
