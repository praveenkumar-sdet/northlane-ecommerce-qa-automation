import { cart, checkout, shop } from '../pages/store';
import { by, message } from '../utils/selectors';

describe('Checkout and orders', () => {
  it('blocks guest checkout and completes an authenticated order', () => {
    cy.fixture('shopper').then(({ valid, delivery }) => {
      shop.add('a2');
      by('cart-nav').should('contain', '(1)');
      cart.open();
      cart.checkout();
      message('Sign in before checkout');
      cy.signIn(valid.email, valid.password);
      by('products').should('be.visible');
      cart.open();
      cart.checkout();
      checkout.placeOrder(delivery.name, delivery.address, delivery.postalCode);
      message('Order confirmed');
      by('order-history').should('contain', 'Pulse Portable Speaker');
      by('cart-nav').should('contain', '(0)');
    });
  });
});
