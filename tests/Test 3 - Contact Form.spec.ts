import { test, expect } from "../fixtures/fixtures";
import { user } from "../data/testData";

test("User can submit contact form", async ({ page, home, contact, cookies }) => {
  page.once("dialog", async (dialog) => {
    expect(dialog.message()).toContain("Success");
    await dialog.accept();
  });

  await home.navigateTo("/");
  await cookies.acceptIfVisible();  
  await home.goToContact();

  await contact.fillForm({
    name: user.name,
    email: user.email,
    subject: user.subject,
    message: user.message,
  });

  await contact.submit();
});
