import { expect } from '@playwright/test';
import LoginPage from '../PageObjects/LoginPage.js';
import AddCanPage from '../PageObjects/AddCanPage.js';
import testData from '../TestData/testData.json' assert { type: 'json' };

class AddCandidateVal {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.addCanPage = new AddCanPage(page);
  }

  async valAddCandidate() {
    const { username, password } = testData[0].data;
    const candidateData = testData[0].addcandidate;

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

    await this.addCanPage.hrprocess.click();
    //wait after clicking widget user header
    await this.page.waitForTimeout(2000);
    

    await expect(this.addCanPage.candidatesHeading).toBeVisible();
    await expect(this.addCanPage.pageSection).toContainText('Candidates');
    await expect(this.addCanPage.addCandidateButton).toBeVisible();
    await this.addCanPage.addCandidateButton.click();
    //wait after clicking header button
    await this.page.waitForTimeout(3000);

    await expect(this.addCanPage.addCandidateHeading).toBeVisible();
    await expect(this.addCanPage.pageSection).toContainText('Add Candidate');
    await expect(this.addCanPage.canNamelabel).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Candidate Name');
    await expect(this.addCanPage.canSourceLabel).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Candidate Source');
    await expect(this.addCanPage.referralLabel).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Referal Employee');
    await expect(this.addCanPage.mobile1Text).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Mobile 1');
    await expect(this.addCanPage.mobile2Text).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Mobile 2');
    await expect(this.addCanPage.expYearsText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Experience in Years');
    await expect(this.addCanPage.expMonthsText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Experience in Months');
    await expect(this.addCanPage.emailText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Email');
    await expect(this.addCanPage.secondaryEmailText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Secondary Email');
    await expect(this.addCanPage.candidateStatusText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Candidate Status');
    await expect(this.addCanPage.currentJobTitleText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Current Job Title');
    await expect(this.addCanPage.currentOrganizationText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Current Organization');
    await expect(this.addCanPage.currentlyInNoticeText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Currently in Notice');
    await expect(this.addCanPage.lastWorkingDayText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Last Working Day');
    await expect(this.addCanPage.noticePeriodText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Notice Period');
    await expect(this.addCanPage.relevantExperienceText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Relevant Experience');
    await expect(this.addCanPage.currentCTCText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Current CTC/Month');
    await expect(this.addCanPage.expectedCTCText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Expected CTC/Month');
    await expect(this.addCanPage.resumeText).toBeVisible();
    await expect(this.addCanPage.section119).toContainText('Resume');

    //Enter the values for each filed and 
    await this.addCanPage.candidateNameInput.click();
    await this.addCanPage.candidateNameInput.fill(candidateData.candidateName);
    await this.addCanPage.candidateSourceButton.click();
    await this.page.locator(candidateData.candidateSourceOptionId).click();
    await this.addCanPage.referralEmployeeButton.click();
    await this.page.locator(candidateData.referralEmployeeOptionId).click();
    await this.addCanPage.mobile1Input.click();
    await this.addCanPage.mobile1Input.fill(candidateData.mobile1);
    await this.addCanPage.mobile2Input.click();
    await this.addCanPage.mobile2Input.fill(candidateData.mobile2);
    await this.addCanPage.expYearsInput.click();
    await this.addCanPage.expYearsInput.fill(candidateData.experienceYears);
    await this.addCanPage.expMonthsInput.click();
    await this.addCanPage.expMonthsInput.fill(candidateData.experienceMonths);
    await this.addCanPage.emailInput.click();
    await this.addCanPage.emailInput.fill(candidateData.email);
    await this.addCanPage.emailInput.press('Tab');
    await this.addCanPage.secondaryEmailInput.click();
    await this.addCanPage.secondaryEmailInput.fill(candidateData.secondaryEmail);
    await this.addCanPage.prospectCombo.click();
    await this.page.locator(candidateData.prospectOptionId).click();
    await this.addCanPage.currentJobTitleInput.click();
    await this.addCanPage.currentJobTitleInput.fill(candidateData.currentJobTitle);
    await this.addCanPage.currentOrganizationInput.click();
    await this.addCanPage.currentOrganizationInput.fill(candidateData.currentOrganization);
    await this.addCanPage.currentlyInNoticeCheckbox.check();
    await this.addCanPage.currentlyInNoticeCheckbox.uncheck();
    await this.addCanPage.lastWorkingDayInput.click();
    await this.addCanPage.calendarNextMonth.click();
    await this.addCanPage.calendarNextMonth.click();
    await this.addCanPage.calendarDay30.click();
    await this.addCanPage.noticePeriodInput.click();
    await this.addCanPage.noticePeriodInput.fill(candidateData.noticePeriod);
    await this.addCanPage.relevantExperienceInput.click();
    await this.addCanPage.relevantExperienceInput.fill(candidateData.relevantExperience);
    await this.addCanPage.currentCTCInput.click();
    await this.addCanPage.currentCTCInput.fill(candidateData.currentCTC);
    await this.addCanPage.expectedCTCInput.click();
    await this.addCanPage.expectedCTCInput.fill(candidateData.expectedCTC);
    await expect(this.addCanPage.submitButton).toBeVisible();
    await this.addCanPage.submitButton.click();
    //wait after clicking submit button
    await this.page.waitForTimeout(3000);

    await expect(this.addCanPage.editCandidateDetailsText).toBeVisible();
    await expect(this.page.locator('ol')).toContainText('Edit Candidate Details');
    await expect(this.addCanPage.basicDetailsHeading).toBeVisible();
    await expect(this.addCanPage.candidateDetailsHeading).toBeVisible();
    await expect(this.addCanPage.section120SubmitButton).toBeVisible();
    await this.addCanPage.section120SubmitButton.click();
    //wait after clicking submit button
    await this.page.waitForTimeout(2000);
    await expect(this.addCanPage.addedCandidateText).toBeVisible();
  }
}

export default AddCandidateVal;
