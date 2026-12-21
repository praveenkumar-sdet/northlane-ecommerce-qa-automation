import { shop } from '../pages/store';
import { by, message } from '../utils/selectors';

describe('Products and wishlist', () => {
  it('searches, handles empty results and sorts by price', () => {
    shop.search('headphones');
    shop.products().should('have.length', 1);
    shop.product('a1').should('contain', 'Orbit');
    shop.search('not-a-product');
    by('empty-products').should('be.visible');
    shop.clearSearch();
    shop.category('Audio');
    shop.products().should('have.length', 2);
    shop.sort('price-asc');
    shop.products().first().should('have.attr', 'data-testid', 'product-a2');
  });

  it('filters stock and views product details', () => {
    shop.category('Wearables');
    shop.product('w2').find('[data-add]').should('be.disabled');
    shop.inStock();
    shop.product('w2').should('not.exist');
    shop.details('w1');
    cy.contains('h2', 'Tempo Smart Watch').should('be.visible');
  });

  it('adds and removes wishlist entries', () => {
    shop.wishlist('a1');
    message('Wishlist updated');
    shop.openWishlist();
    shop.product('a1').should('be.visible');
    shop.wishlist('a1');
    by('empty-products').should('be.visible');
  });
});
