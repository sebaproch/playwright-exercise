import { test, expect } from    '../fixtures/fixtures';
import { user } from '../data/testData';

test('Submit contact form', async ({ home, contact }) => {
  await home.navigateTo('/');
  await home.goToContact();

  await contact.fillForm(
    user.name,
    user.email,
    user.subject,
    user.message
  );

  await contact.submitForm();

  expect(await contact.isSuccessMessageVisible()).toBeTruthy();
});