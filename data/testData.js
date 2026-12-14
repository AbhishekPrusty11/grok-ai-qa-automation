const testData = {
  login: {
    invalidUsername: 'invalid_user',
    invalidPassword: 'invalid_password',
    lockedOutUsername: 'locked_out_user',
  },
  loginErrors: {
    invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  },
  customer: {
    firstName: 'Abhishek',
    lastName: 'Prusty',
    postalCode: '751001',
  },
  product: {
    name: 'Sauce Labs Backpack',
    description:
      'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    quantity: 1,
    price: '$29.99',
    tax: '$2.40',
    total: '$32.39',
  },
  inventory: {
    names: [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ],
    prices: [
      '$29.99',
      '$9.99',
      '$15.99',
      '$49.99',
      '$7.99',
      '$15.99',
    ],
    sorting: {
      az: [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)',
      ],
      za: [
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Onesie',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Bike Light',
        'Sauce Labs Backpack',
      ],
      lohi: ['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99'],
      hilo: ['$49.99', '$29.99', '$15.99', '$15.99', '$9.99', '$7.99'],
    },
  },
  checkoutErrors: {
    firstNameRequired: 'Error: First Name is required',
    lastNameRequired: 'Error: Last Name is required',
    postalCodeRequired: 'Error: Postal Code is required',
  },
  payment: {
    information: 'SauceCard #31337',
    shipping: 'Free Pony Express Delivery!',
  },
  confirmation: {
    heading: 'Thank you for your order!',
    message:
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
  },
};

module.exports = testData;
