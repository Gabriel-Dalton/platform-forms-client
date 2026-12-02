import { expect, test } from "@playwright/test";
import { FormUploadHelper } from "../../helpers/form-upload-helper";

test("New form discards an imported draft while My Forms preserves it for Resume", async ({
  page,
}) => {
  await new FormUploadHelper(page).uploadFormFixture("validFormTemplate", true);
  await page.goto("/en/forms");
  const resume = page.getByRole("link", { name: "Resume editing form" });
  await expect(resume).toBeVisible();

  await page.getByRole("link", { name: "New form", exact: true }).click();
  await expect(page.getByTestId("start-new-form")).toBeVisible();

  // Revisit before the builder initializes another draft.
  await page.goto("/en/forms");
  await expect(page.getByRole("link", { name: "New form", exact: true })).toBeVisible();
  await expect(page.getByTestId("resume-editing-form")).toHaveCount(0);
  await expect(resume).toHaveCount(0);
});
