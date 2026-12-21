import { by, product, nav } from '../utils/selectors';

export const shop = {
  search: (query: string) => by('search').clear().type(query),
  clearSearch: () => by('search').clear(),
  category: (name: string) => by('category').select(name),
  sort: (order: string) => by('sort').select(order),
  inStock: () => by('in-stock').check(),
  products: () => by('products').find('article'),
  product,
  add: (id: string) => product(id).find('[data-add]').click(),
  wishlist: (id: string) => product(id).find('[data-wish]').click(),
  details: (id: string) => product(id).find('[data-detail]').click(),
  openWishlist: () => nav('wishlist'),
};

export const account = {
  open: () => nav('account'),
  register: () => by('toggle-register').click(),
  name: (name: string) => by('name').type(name),
  submit: (email: string, password: string) => {
    by('email').clear().type(email);
    by('password').clear().type(password, { log: false });
    return by('auth-form').submit();
  },
};

export const cart = {
  open: () => nav('cart'),
  quantity: (id: string, quantity: number) =>
    by('cart-' + id).find('input').clear().type(String(quantity)).blur(),
  applyCoupon: (code: string) => {
    by('coupon').clear().type(code);
    return by('apply-coupon').click();
  },
  removeCoupon: () => by('remove-coupon').click(),
  remove: (id: string) => by('cart-' + id).find('[data-remove]').click(),
  total: () => by('total'),
  checkout: () => by('checkout').click(),
};

export const checkout = {
  placeOrder: (name: string, address: string, postalCode: string) => {
    by('delivery-name').type(name);
    by('address').type(address);
    by('postal-code').type(postalCode);
    return by('checkout-form').submit();
  },
};
