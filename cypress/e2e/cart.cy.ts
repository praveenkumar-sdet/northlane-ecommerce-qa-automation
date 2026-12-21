import { cart, shop } from '../pages/store';
import { by, message } from '../utils/selectors';

describe('Shopping cart and discounts', () => {
  it('updates quantities, validates coupons and removes products', () => {
    cy.fixture('shopper').then(({ coupons }) => {
      shop.add('t2');
      by('cart-nav').should('contain', '(1)');
      cart.open();
      cart.quantity('t2', 2);
      cart.total().should('contain', '$58.00');
      cart.applyCoupon(coupons.invalid);
      message('invalid');
      cart.applyCoupon(coupons.valid);
      cart.total().should('contain', '$52.20');
      cart.removeCoupon();
      cart.total().should('contain', '$58.00');
      cart.remove('t2');
      by('empty-cart').should('be.visible');
    });
  });

  it('supports mobile shopping', () => {
    cy.viewport(390, 844);
    by('products').should('be.visible');
    shop.add('t1');
    by('cart-nav').should('contain', '(1)');
    cart.open();
    by('cart-t1').should('be.visible');
  });
});
