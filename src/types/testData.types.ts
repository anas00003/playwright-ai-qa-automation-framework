export interface User {
  username: string;
  password: string;
}

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface Products {
  backpack: string;
  bikeLight: string;
}

export interface TestData {
  validUser: User;
  invalidUser: User;
  checkoutInfo: CheckoutInfo;
  products: Products;
}