# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRMS_AddCandidate.spec.js >> HRMS Add Candidate
- Location: tests\HRMS_AddCandidate.spec.js:6:5

# Error details

```
Error: page.waitForTimeout: Page crashed
```

# Test source

```ts
  1   | import { expect } from '@playwright/test';
  2   | import LoginPage from '../PageObjects/LoginPage.js';
  3   | import AddCanPage from '../PageObjects/AddCanPage.js';
  4   | import testData from '../TestData/testData.json' assert { type: 'json' };
  5   | 
  6   | class AddCandidateVal {
  7   |   constructor(page) {
  8   |     this.page = page;
  9   |     this.loginPage = new LoginPage(page);
  10  |     this.addCanPage = new AddCanPage(page);
  11  |   }
  12  | 
  13  |   async valAddCandidate() {
  14  |     const { username, password } = testData[0].data;
  15  |     const candidateData = testData[0].addcandidate;
  16  | 
  17  |     console.log(`Using username: ${username} and password: ${password} for login validation.`);
  18  | 
  19  |     //Launch the URL
  20  |     await this.page.goto('https://hrmsdemo.tdesk.io/login');
  21  |     await this.page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded
  22  | 
  23  |     //Validate the UI elements are visible on the login page
  24  |     await expect(this.loginPage.headingLabel).toBeVisible();
  25  |     console.log('Heading label is visible.');
  26  |     await expect(this.loginPage.titleLabel).toBeVisible();
  27  |     console.log('Title label is visible.');
  28  |     await expect(this.loginPage.usernameInput).toBeVisible();
  29  |     console.log('Username input is visible.');
  30  |     await expect(this.loginPage.passwordInput).toBeVisible();
  31  |     console.log('Password input is visible.');
  32  |     await expect(this.loginPage.loginButton).toBeVisible();
  33  |     console.log('Login button is visible.');
  34  |     await expect(this.loginPage.rememberMeCheckbox).toBeVisible();
  35  |     console.log('Remember me checkbox is visible.');
  36  |     await expect(this.loginPage.forgotPasswordLink).toBeVisible();
  37  |     console.log('Forgot password link is visible.');
  38  | 
  39  |     //Validate the login functionality with the provided username and password
  40  |     await this.loginPage.usernameInput.fill(username);
  41  |     //wait after filling username
  42  |     await this.page.waitForTimeout(1000);
  43  |     await this.loginPage.passwordInput.fill(password);
  44  |     //wait after filling password
> 45  |     await this.page.waitForTimeout(1000);
      |                     ^ Error: page.waitForTimeout: Page crashed
  46  |     await this.loginPage.loginButton.click();
  47  |     //wait after clicking login button
  48  |     await this.page.waitForTimeout(6000);
  49  | 
  50  |     // Verify the successful login by checking for a specific element on the landing page after login if not place catch block to capture the error and log it
  51  |     try {
  52  |       await expect(this.loginPage.dashboardHeading).toBeVisible();
  53  |       console.log('Login successful, redirected to dashboard.');
  54  |     } catch (error) {
  55  |       await expect(this.loginPage.errorMessage).toBeVisible();
  56  |       const errMsg = await this.loginPage.errorMessage.textContent();
  57  |       console.error('Login failed with error message:', errMsg);
  58  |       throw new Error(`Login failed with error message: ${errMsg}`);
  59  |     }
  60  | 
  61  |     await this.addCanPage.hrprocess.click();
  62  |     //wait after clicking widget user header
  63  |     await this.page.waitForTimeout(2000);
  64  |     
  65  | 
  66  |     await expect(this.addCanPage.candidatesHeading).toBeVisible();
  67  |     await expect(this.addCanPage.pageSection).toContainText('Candidates');
  68  |     await expect(this.addCanPage.addCandidateButton).toBeVisible();
  69  |     await this.addCanPage.addCandidateButton.click();
  70  |     //wait after clicking header button
  71  |     await this.page.waitForTimeout(3000);
  72  | 
  73  |     await expect(this.addCanPage.addCandidateHeading).toBeVisible();
  74  |     await expect(this.addCanPage.pageSection).toContainText('Add Candidate');
  75  |     await expect(this.addCanPage.canNamelabel).toBeVisible();
  76  |     await expect(this.addCanPage.section119).toContainText('Candidate Name');
  77  |     await expect(this.addCanPage.canSourceLabel).toBeVisible();
  78  |     await expect(this.addCanPage.section119).toContainText('Candidate Source');
  79  |     await expect(this.addCanPage.referralLabel).toBeVisible();
  80  |     await expect(this.addCanPage.section119).toContainText('Referal Employee');
  81  |     await expect(this.addCanPage.mobile1Text).toBeVisible();
  82  |     await expect(this.addCanPage.section119).toContainText('Mobile 1');
  83  |     await expect(this.addCanPage.mobile2Text).toBeVisible();
  84  |     await expect(this.addCanPage.section119).toContainText('Mobile 2');
  85  |     await expect(this.addCanPage.expYearsText).toBeVisible();
  86  |     await expect(this.addCanPage.section119).toContainText('Experience in Years');
  87  |     await expect(this.addCanPage.expMonthsText).toBeVisible();
  88  |     await expect(this.addCanPage.section119).toContainText('Experience in Months');
  89  |     await expect(this.addCanPage.emailText).toBeVisible();
  90  |     await expect(this.addCanPage.section119).toContainText('Email');
  91  |     await expect(this.addCanPage.secondaryEmailText).toBeVisible();
  92  |     await expect(this.addCanPage.section119).toContainText('Secondary Email');
  93  |     await expect(this.addCanPage.candidateStatusText).toBeVisible();
  94  |     await expect(this.addCanPage.section119).toContainText('Candidate Status');
  95  |     await expect(this.addCanPage.currentJobTitleText).toBeVisible();
  96  |     await expect(this.addCanPage.section119).toContainText('Current Job Title');
  97  |     await expect(this.addCanPage.currentOrganizationText).toBeVisible();
  98  |     await expect(this.addCanPage.section119).toContainText('Current Organization');
  99  |     await expect(this.addCanPage.currentlyInNoticeText).toBeVisible();
  100 |     await expect(this.addCanPage.section119).toContainText('Currently in Notice');
  101 |     await expect(this.addCanPage.lastWorkingDayText).toBeVisible();
  102 |     await expect(this.addCanPage.section119).toContainText('Last Working Day');
  103 |     await expect(this.addCanPage.noticePeriodText).toBeVisible();
  104 |     await expect(this.addCanPage.section119).toContainText('Notice Period');
  105 |     await expect(this.addCanPage.relevantExperienceText).toBeVisible();
  106 |     await expect(this.addCanPage.section119).toContainText('Relevant Experience');
  107 |     await expect(this.addCanPage.currentCTCText).toBeVisible();
  108 |     await expect(this.addCanPage.section119).toContainText('Current CTC/Month');
  109 |     await expect(this.addCanPage.expectedCTCText).toBeVisible();
  110 |     await expect(this.addCanPage.section119).toContainText('Expected CTC/Month');
  111 |     await expect(this.addCanPage.resumeText).toBeVisible();
  112 |     await expect(this.addCanPage.section119).toContainText('Resume');
  113 | 
  114 |     //Enter the values for each filed and 
  115 |     await this.addCanPage.candidateNameInput.click();
  116 |     await this.addCanPage.candidateNameInput.fill(candidateData.candidateName);
  117 |     await this.addCanPage.candidateSourceButton.click();
  118 |     await this.page.locator(candidateData.candidateSourceOptionId).click();
  119 |     await this.addCanPage.referralEmployeeButton.click();
  120 |     await this.page.locator(candidateData.referralEmployeeOptionId).click();
  121 |     await this.addCanPage.mobile1Input.click();
  122 |     await this.addCanPage.mobile1Input.fill(candidateData.mobile1);
  123 |     await this.addCanPage.mobile2Input.click();
  124 |     await this.addCanPage.mobile2Input.fill(candidateData.mobile2);
  125 |     await this.addCanPage.expYearsInput.click();
  126 |     await this.addCanPage.expYearsInput.fill(candidateData.experienceYears);
  127 |     await this.addCanPage.expMonthsInput.click();
  128 |     await this.addCanPage.expMonthsInput.fill(candidateData.experienceMonths);
  129 |     await this.addCanPage.emailInput.click();
  130 |     await this.addCanPage.emailInput.fill(candidateData.email);
  131 |     await this.addCanPage.emailInput.press('Tab');
  132 |     await this.addCanPage.secondaryEmailInput.click();
  133 |     await this.addCanPage.secondaryEmailInput.fill(candidateData.secondaryEmail);
  134 |     await this.addCanPage.prospectCombo.click();
  135 |     await this.page.locator(candidateData.prospectOptionId).click();
  136 |     await this.addCanPage.currentJobTitleInput.click();
  137 |     await this.addCanPage.currentJobTitleInput.fill(candidateData.currentJobTitle);
  138 |     await this.addCanPage.currentOrganizationInput.click();
  139 |     await this.addCanPage.currentOrganizationInput.fill(candidateData.currentOrganization);
  140 |     await this.addCanPage.currentlyInNoticeCheckbox.check();
  141 |     await this.addCanPage.currentlyInNoticeCheckbox.uncheck();
  142 |     await this.addCanPage.lastWorkingDayInput.click();
  143 |     await this.addCanPage.calendarNextMonth.click();
  144 |     await this.addCanPage.calendarNextMonth.click();
  145 |     await this.addCanPage.calendarDay30.click();
```