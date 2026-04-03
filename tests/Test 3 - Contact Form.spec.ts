import { test } from "../fixtures/fixtures";
import { user } from "../data/testData";

test("Submit contact form", async ({ page, home, contact }) => {
  page.on("dialog", async (dialog) => {
    await dialog.accept();
  });
  await home.navigateTo("/");
  await home.goToContact();

  await contact.fillForm(user.name, user.email, user.subject, user.message);

  await contact.submitForm();

  await contact.expectSuccessMessage();
});
