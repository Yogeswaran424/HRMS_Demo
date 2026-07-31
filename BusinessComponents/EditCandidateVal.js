import { expect } from '@playwright/test';
import LoginPage from '../PageObjects/LoginPage.js';
import EditCanPage from '../PageObjects/EditCanPage.js';
import testData from '../TestData/testData.json' assert { type: 'json' };
import ViewPage from '../PageObjects/ViewPage.js';

class EditCandidateVal {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.editCanPage = new EditCanPage(page);
    this.viewPage = new ViewPage(page);
  }

  async valEditCandidate() {
    const { username, password } = testData[0].data;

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
    await this.page.waitForTimeout(1000);
    await this.loginPage.passwordInput.fill(password);
    await this.page.waitForTimeout(1000);
    await this.loginPage.loginButton.click();
    await this.page.waitForTimeout(4000);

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

    const editData = testData[0].editcandidate;

    await this.page.goto('https://hrmsdemo.tdesk.io/hr_process/3/p/97/baa3e08c-6888-46d5-b8e7-4a3b5637e6ec/r/495/659c5fe0-d75d-4c57-9571-258f8be319d5');
    await this.page.waitForTimeout(2000);
    //wait time after page load for this element
    await this.page.waitForTimeout(2000);

    await expect(this.editCanPage.editCandidateDetailsText).toBeVisible();
    await expect(this.editCanPage.candidateNameText).toBeVisible();
    await expect(this.editCanPage.candidateSourceText).toBeVisible();
    await expect(this.editCanPage.mobile1Text).toBeVisible();

    await this.editCanPage.candidateNameInput.click();
    await this.page.waitForTimeout(500);
    await this.editCanPage.candidateNameInput.fill(editData.candidateName);
  }

  async valViewCandidate() {
      const { username, password } = testData[0].data;
      const notes = [];
  
      const addNote = (message) => {
        console.log(message);
        notes.push(message);
      };
  
      addNote(`Using username: ${username} and password: ${password} for login validation.`);
  
      //Launch the URL
      await this.page.goto('https://hrmsdemo.tdesk.io/login');
      await this.page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded
  
      //Validate the UI elements are visible on the login page
      await expect(this.loginPage.headingLabel).toBeVisible();
      addNote('Heading label is visible.');
      await expect(this.loginPage.titleLabel).toBeVisible();
      addNote('Title label is visible.');
      await expect(this.loginPage.usernameInput).toBeVisible();
      addNote('Username input is visible.');
      await expect(this.loginPage.passwordInput).toBeVisible();
      addNote('Password input is visible.');
      await expect(this.loginPage.loginButton).toBeVisible();
      addNote('Login button is visible.');
      await expect(this.loginPage.rememberMeCheckbox).toBeVisible();
      addNote('Remember me checkbox is visible.');
      await expect(this.loginPage.forgotPasswordLink).toBeVisible();
      addNote('Forgot password link is visible.');
  
      //Validate the login functionality with the provided username and password
      await this.loginPage.usernameInput.fill(username);
      await this.page.waitForTimeout(1000);
      await this.loginPage.passwordInput.fill(password);
      await this.page.waitForTimeout(1000);
      await this.loginPage.loginButton.click();
      await this.page.waitForTimeout(6000);
  
      // Verify the successful login by checking for a specific element on the landing page after login if not place catch block to capture the error and log it
      try {
        await expect(this.loginPage.dashboardHeading).toBeVisible();
        addNote('Login successful, redirected to dashboard.');
      } catch (error) {
        await expect(this.loginPage.errorMessage).toBeVisible();
        const errMsg = await this.loginPage.errorMessage.textContent();
        addNote(`Login failed with error message: ${errMsg}`);
        throw new Error(`Login failed with error message: ${errMsg}`);
      }
      await this.editCanPage.hrprocess.click();
      //wait time after click
      await this.page.waitForTimeout(1000);
      await this.page.goto('https://hrmsdemo.tdesk.io/hr_process/3/p/187/94a0fd07-5f9c-405e-b893-6dec5496c40a/r/495/659c5fe0-d75d-4c57-9571-258f8be319d5');
      await this.page.waitForTimeout(3000);
  
      const viewValidations = [
        { label: 'Candidate Name', locator: this.viewPage.candidateName },
        { label: 'Candidate Code', locator: this.viewPage.candidateCode },
        { label: 'Candidate Status', locator: this.viewPage.candidateStatus },
        { label: 'Candidate Owner', locator: this.viewPage.candidateOwner },
        { label: 'Candidate Mobile 1', locator: this.viewPage.candidateMobile1 },
        { label: 'Candidate Mobile 2', locator: this.viewPage.candidateMobile2 },
        { label: 'Candidate Email', locator: this.viewPage.candidateEmail },
        { label: 'Candidate Secondary Email', locator: this.viewPage.candidateSecondaryEmail }
      ];
  
      for (const item of viewValidations) {
        await expect(item.locator).toBeVisible();
        const text = await item.locator.textContent();
        addNote(`${item.label}: ${text?.trim()}`);
      }
    }

}

export default EditCandidateVal;
