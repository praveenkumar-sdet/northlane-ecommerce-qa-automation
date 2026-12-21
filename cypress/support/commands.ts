import { by, message } from '../utils/selectors';
import { account } from '../pages/store';

declare global {
  namespace Cypress {
    interface Chainable {
      openStore(): Chainable<JQuery<HTMLElement>>;
      signIn(email: string, password: string): Chainable<JQuery<HTMLElement>>;
    }
  }
}

Cypress.Commands.add('openStore', () => {
  cy.visit('/');
  by('products').should('be.visible');
  return by('account-nav').should('be.enabled');
});

Cypress.Commands.add('signIn', (email: string, password: string) => {
  account.submit(email, password);
  return message('Welcome');
});
