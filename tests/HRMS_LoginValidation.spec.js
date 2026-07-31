// @ts-check
import { test } from '@playwright/test';
import LoginValidation from '../BusinessComponents/LoginValidation.js';


test('HRMS Login Validation', async ({ page }) => {
  const loginValidation = new LoginValidation(page);

  await loginValidation.validateSuccessfulLogin();
});
