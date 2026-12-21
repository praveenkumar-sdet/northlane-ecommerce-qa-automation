import { account } from '../pages/store';
import { message, uniqueEmail } from '../utils/selectors';

describe('Authentication', () => {
  it('rejects invalid credentials, signs in and logs out', () => {
    cy.fixture('shopper').then(({ valid, invalid }) => {
      account.open();
      account.submit(invalid.email, invalid.password);
      message('Invalid');
      cy.signIn(valid.email, valid.password);
      account.open();
      message('Signed out');
    });
  });

  it('registers a synthetic shopper', () => {
    cy.fixture('shopper').then(({ registration }) => {
      account.open();
      account.register();
      account.name(registration.name);
      account.submit(uniqueEmail(), registration.password);
      message('Welcome, ' + registration.name);
    });
  });
});
