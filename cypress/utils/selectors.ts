export const by = (id: string) => cy.get('[data-testid="' + id + '"]');
export const product = (id: string) => by('product-' + id);
export const nav = (id: string) => by(id + '-nav').click();
export const message = (value: string) => by('message').should('contain', value);
export const uniqueEmail = () => 'shopper-' + Date.now() + '@example.test';
