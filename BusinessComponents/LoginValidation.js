import { expect } from '@playwright/test';
import LoginPage from '../PageObjects/LoginPage.js';
import testData from '../TestData/testData.json' assert { type: 'json' };

class LoginValidation {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
  }

  async validateSuccessfulLogin() {
    const username = testData[0].data.username;
    const password = testData[0].data.password;

    console.log(`Using username: ${username} and password: ${password} for login validation.`);

    //Launch the URL
    await this.page.goto('https://hrmsdemo.tdesk.io/login');
    await this.page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded

    //Validate the UI elements are visible on the login page
    await expect(this.loginPage.headingLabel).toBeVisible();
    console.log('Heading label is visible.');
    await expect(this.loginPage.titleLabel).toBeVisible();
    console.log('Title label is visible.');
    await expect(this.loginPage.usernameInput).toBeVisible();
    console.log('Username input is visible.');
    await expect(this.loginPage.passwordInput).toBeVisible();
    console.log('Password input is visible.');
    await expect(this.loginPage.loginButton).toBeVisible();
    console.log('Login button is visible.');
    await expect(this.loginPage.rememberMeCheckbox).toBeVisible();
    console.log('Remember me checkbox is visible.');
    await expect(this.loginPage.forgotPasswordLink).toBeVisible();
    console.log('Forgot password link is visible.');

    //Validate the login functionality with the provided username and password
    await this.loginPage.usernameInput.fill(username);
    //wait after filling username
    await this.page.waitForTimeout(1000);
    await this.loginPage.passwordInput.fill(password);
    //wait after filling password
    await this.page.waitForTimeout(1000);
    await this.loginPage.loginButton.click();
    //wait after clicking login button
    await this.page.waitForTimeout(6000);

    // Verify the successful login by checking for a specific element on the landing page after login if not place catch block to capture the error and log it
    try {
      await expect(this.loginPage.dashboardHeading).toBeVisible();
      console.log('Login successful, redirected to dashboard.');
    } catch (error) {
      await expect(this.loginPage.errorMessage).toBeVisible();
      const errMsg = await this.loginPage.errorMessage.textContent();
      console.error('Login failed with error message:', errMsg);
      throw new Error(`Login failed with error message: ${errMsg}`);
    }
  }

  async validateInvalidLogin() {
    // Implement the logic to validate invalid login scenarios
    console.log('Validating invalid login scenarios...');

    const username = testData[0].data.username;
    const password = testData[0].data.password;

    console.log(`Using username: ${username} and password: ${password} for login validation.`);

    //Launch the URL
    await this.page.goto('https://hrmsdemo.tdesk.io/login');
    await this.page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded

    //Validate the UI elements are visible on the login page
    await expect(this.loginPage.headingLabel).toBeVisible();
    console.log('Heading label is visible.');
    await expect(this.loginPage.titleLabel).toBeVisible();
    console.log('Title label is visible.');
    await expect(this.loginPage.usernameInput).toBeVisible();
    console.log('Username input is visible.');
    await expect(this.loginPage.passwordInput).toBeVisible();
    console.log('Password input is visible.');
    await expect(this.loginPage.loginButton).toBeVisible();
    console.log('Login button is visible.');
    await expect(this.loginPage.rememberMeCheckbox).toBeVisible();
    console.log('Remember me checkbox is visible.');
    await expect(this.loginPage.forgotPasswordLink).toBeVisible();
    console.log('Forgot password link is visible.');

    //Validate the login functionality with the provided username and password
    await this.loginPage.usernameInput.fill("username");
    //wait after filling username
    await this.page.waitForTimeout(1000);
    await this.loginPage.passwordInput.fill("password");
    //wait after filling password
    await this.page.waitForTimeout(1000);
    await this.loginPage.loginButton.click();
    //wait after clicking login button
    await this.page.waitForTimeout(6000);

    // Verify the successful login by checking for a specific element on the landing page after login if not place catch block to capture the error and log it
    try {
      await expect(this.loginPage.dashboardHeading).toBeVisible();
      console.log('Login successful, redirected to dashboard.');
    } catch (error) {
      await expect(this.loginPage.errorMessage).toBeVisible();
      const errMsg = await this.loginPage.errorMessage.textContent();
      console.error('Login failed with error message:', errMsg);
    }
  }
}

export default LoginValidation;
