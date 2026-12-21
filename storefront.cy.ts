// Each test starts with an isolated browser session; checkout uses synthetic data only.
const by=(id:string)=>cy.get('[data-testid="'+id+'"]');
const product=(id:string)=>by('product-'+id);
const nav=(id:string)=>by(id+'-nav').click();
const login=()=>{nav('account');by('email').type('demo@example.test');by('password').type('Demo123!');by('auth-form').submit();by('message').should('contain','Welcome');};
const add=(id:string)=>product(id).find('[data-add]').click();
describe('Northlane end-to-end store',()=>{
 beforeEach(()=>{cy.visit('/');by('products').should('be.visible');by('account-nav').should('be.enabled');});
 it('searches, checks empty results and sorts price',()=>{
  by('search').type('headphones');by('products').find('article').should('have.length',1);
  product('a1').should('contain','Orbit');
  by('search').clear().type('not-a-product');by('empty-products').should('be.visible');
  by('search').clear();by('category').select('Audio');by('products').find('article').should('have.length',2);
  by('sort').select('price-asc');by('products').find('article').first().should('have.attr','data-testid','product-a2');
 });
 it('filters stock and views product details',()=>{
  by('category').select('Wearables');product('w2').find('[data-add]').should('be.disabled');
  by('in-stock').check();product('w2').should('not.exist');
  product('w1').find('[data-detail]').click();cy.contains('h2','Tempo Smart Watch').should('be.visible');
 });
 it('adds and removes wishlist entries',()=>{
  product('a1').find('[data-wish]').click();by('message').should('contain','Wishlist updated');
  nav('wishlist');product('a1').should('be.visible');
  product('a1').find('[data-wish]').click();by('empty-products').should('be.visible');
 });
 it('updates quantities, validates coupon and removes product',()=>{
  add('t2');by('cart-nav').should('contain','(1)');nav('cart');
  by('cart-t2').find('input').clear().type('2').blur();by('total').should('contain','$58.00');
  by('coupon').type('INVALID');by('apply-coupon').click();by('message').should('contain','invalid');
  by('coupon').clear().type('WELCOME10');by('apply-coupon').click();by('total').should('contain','$52.20');
  by('remove-coupon').click();by('total').should('contain','$58.00');
  by('cart-t2').find('[data-remove]').click();by('empty-cart').should('be.visible');
 });
 it('rejects invalid credentials then signs in and logs out',()=>{
  nav('account');by('email').type('wrong@example.test');by('password').type('Wrong123!');by('auth-form').submit();by('message').should('contain','Invalid');
  by('email').clear().type('demo@example.test');by('password').clear().type('Demo123!');by('auth-form').submit();by('message').should('contain','Welcome');
  nav('account');by('message').should('contain','Signed out');
 });
 it('registers a synthetic shopper',()=>{
  nav('account');by('toggle-register').click();by('name').type('Portfolio Shopper');by('email').type('shopper-'+Date.now()+'@example.test');by('password').type('Demo123!');by('auth-form').submit();by('message').should('contain','Welcome, Portfolio Shopper');
 });
 it('blocks guest checkout and completes an authenticated order',()=>{
  add('a2');nav('cart');by('checkout').click();by('message').should('contain','Sign in before checkout');
  by('email').type('demo@example.test');by('password').type('Demo123!');by('auth-form').submit();by('message').should('contain','Welcome');
  nav('cart');by('checkout').click();by('delivery-name').type('Demo Shopper');by('address').type('Synthetic Street 1');by('postal-code').type('10001');by('checkout-form').submit();
  by('message').should('contain','Order confirmed');by('order-history').should('contain','Pulse Portable Speaker');by('cart-nav').should('contain','(0)');
 });
 it('supports mobile shopping',()=>{
  cy.viewport(390,844);by('products').should('be.visible');add('t1');nav('cart');by('cart-t1').should('be.visible');
 });
});
