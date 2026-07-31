# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRMS_EditCandidate.spec.js >> HRMS Edit Candidate
- Location: tests\HRMS_EditCandidate.spec.js:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f2e2]:
  - navigation [ref=f2e3]:
    - list [ref=f2e5]:
      - listitem [ref=f2e6]:
        - button "" [ref=f2e7] [cursor=pointer]
      - listitem [ref=f2e9]:
        - link "Welcome to HRMS Demo" [ref=f2e10] [cursor=pointer]:
          - /url: "#"
    - list [ref=f2e11]:
      - listitem [ref=f2e12]:
        - link "" [expanded] [ref=f2e13] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f2e15]:
        - link " Surendar_Testing" [expanded] [ref=f2e16] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f2e17]: 
          - text: Surendar_Testing
        - text:    
  - complementary [ref=f2e18]:
    - link [ref=f2e19] [cursor=pointer]:
      - /url: https://hrmsdemo.tdesk.io
      - heading "HRMS Demo" [level=3] [ref=f2e20]
    - navigation [ref=f2e25]:
      - menu [ref=f2e26]:
        - listitem [ref=f2e27]:
          - link " Candidates" [ref=f2e29] [cursor=pointer]:
            - /url: https://hrmsdemo.tdesk.io/hr_process/3/p/95/a1294367-4986-4afe-87b6-7bf68708e091
            - generic [ref=f2e30]: 
            - paragraph [ref=f2e31]: Candidates
  - generic [ref=f2e37]:
    - navigation "breadcrumb" [ref=f2e38]:
      - list [ref=f2e39]:
        - listitem [ref=f2e40]:
          - link "" [ref=f2e41] [cursor=pointer]:
            - /url: https://hrmsdemo.tdesk.io
        - listitem [ref=f2e43]: / Edit Candidate Details
    - generic [ref=f2e46]:
      - generic [ref=f2e48]:
        - heading "Basic Details" [level=3] [ref=f2e50]
        - generic [ref=f2e51]:
          - generic [ref=f2e52] [cursor=pointer]: 
          - button "" [ref=f2e54] [cursor=pointer]
      - generic [ref=f2e58]:
        - generic [ref=f2e59]:
          - generic [ref=f2e60]:
            - generic [ref=f2e61]: Candidate Name *
            - textbox [ref=f2e63]: TESTERQAWEQASWER
          - generic [ref=f2e64]:
            - generic [ref=f2e65]: Candidate Code
            - generic [ref=f2e66]: 2026|CND|017
        - generic [ref=f2e68]:
          - generic [ref=f2e69]:
            - generic [ref=f2e70]: Candidate Source *
            - generic [ref=f2e74]:
              - combobox "Select Candidate Source" [ref=f2e75]:
                - option
                - option "Select Candidate Source"
                - option "Indeed"
                - option "Direct"
                - option "Reference"
                - option "Naukri"
                - option "LinkedIn"
                - option "Freshersworld"
                - option "WhatsApp" [selected]
                - option "iimjobs"
                - option "updazz"
                - option "Consultants"
                - option "Website"
              - combobox "WhatsApp" [ref=f2e76] [cursor=pointer]
          - generic [ref=f2e80]:
            - generic [ref=f2e81]: Mobile 1 *
            - textbox [ref=f2e83]: "36985201654687"
          - generic [ref=f2e84]:
            - generic [ref=f2e85]: Mobile 2
            - textbox [ref=f2e87]: "8745126978984"
        - generic [ref=f2e88]:
          - generic [ref=f2e89]:
            - generic [ref=f2e90]: Experience in Years
            - spinbutton [ref=f2e92]: "10"
          - generic [ref=f2e93]:
            - generic [ref=f2e94]: Experience in Months
            - spinbutton [ref=f2e96]: "5"
          - generic [ref=f2e97]:
            - generic [ref=f2e98]: Email *
            - textbox [ref=f2e100]: test@testing.com
        - generic [ref=f2e101]:
          - generic [ref=f2e102]:
            - generic [ref=f2e103]: Secondary Email
            - textbox [ref=f2e105]: tester@testerweing.com
          - generic [ref=f2e106]:
            - generic [ref=f2e107]: Active
            - checkbox [checked] [ref=f2e109]
        - button "Submit" [ref=f2e114] [cursor=pointer]
    - list [ref=f2e120]:
      - listitem [ref=f2e121]:
        - link "Basic Details" [ref=f2e122] [cursor=pointer]:
          - /url: https://hrmsdemo.tdesk.io/hr_process/3/p/97/baa3e08c-6888-46d5-b8e7-4a3b5637e6ec/r/495/659c5fe0-d75d-4c57-9571-258f8be319d5
      - listitem [ref=f2e123]:
        - link "Communication" [ref=f2e124] [cursor=pointer]:
          - /url: https://hrmsdemo.tdesk.io/hr_process/3/p/187/94a0fd07-5f9c-405e-b893-6dec5496c40a/r/495/659c5fe0-d75d-4c57-9571-258f8be319d5
    - generic [ref=f2e127]:
      - generic [ref=f2e129]:
        - heading "Candidate Details" [level=3] [ref=f2e131]
        - generic [ref=f2e132]:
          - generic [ref=f2e133] [cursor=pointer]: 
          - button "" [ref=f2e135] [cursor=pointer]
      - generic [ref=f2e139]:
        - generic [ref=f2e140]:
          - generic [ref=f2e141]:
            - generic [ref=f2e142]: Candidate Status *
            - generic [ref=f2e146]:
              - combobox "Select Candidate Status" [ref=f2e147]:
                - option
                - option "Select Candidate Status"
                - option "Prospect"
                - option "Negative"
                - option "Associated"
                - option "Screening - Suitable"
                - option "Profile Rejected"
                - option "Suitable for Other Roles"
                - option "Pipeline"
                - option "Inteview Scheduled" [selected]
                - option "Function Level Shortlisted"
                - option "Function Level Rejected"
                - option "Candidate No Show"
                - option "Onboarded"
                - option "Offer Raised"
                - option "HR Level Shortlisted"
                - option "HR Level Rejected"
                - option "Panel Level Shortlisted"
                - option "Panel Level Rejected"
                - option "Document Collection"
                - option "Serving Notice Period"
                - option "Dropped"
              - combobox "Inteview Scheduled" [ref=f2e148] [cursor=pointer]
          - generic [ref=f2e152]:
            - generic [ref=f2e153]: Candidate Stage *
            - generic [ref=f2e157]:
              - combobox "Select Candidate Stage" [ref=f2e158]:
                - option
                - option "Select Candidate Stage"
                - option "Inteview Scheduled" [selected]
              - combobox "Inteview Scheduled" [ref=f2e159] [cursor=pointer]
          - generic [ref=f2e163]:
            - generic [ref=f2e164]: Candidate Owner
            - paragraph [ref=f2e167]: Surendar_Testing
        - generic [ref=f2e168]: Candidate Status Changed At
        - generic [ref=f2e174]:
          - generic [ref=f2e175]: Skill set
          - textbox [ref=f2e178]: QA Testing
        - generic [ref=f2e180]:
          - generic [ref=f2e181]: Resume
          - generic [ref=f2e184]:
            - button "Choose File" [ref=f2e185]
            - generic [ref=f2e186]: "Choose file (max-size: 15MB) Browse"
        - button "Submit" [ref=f2e191] [cursor=pointer]
    - generic [ref=f2e194]:
      - generic [ref=f2e196]:
        - heading "Previous Organization Detail" [level=3] [ref=f2e198]
        - generic [ref=f2e199]:
          - generic [ref=f2e200] [cursor=pointer]: 
          - button "" [ref=f2e202] [cursor=pointer]
      - generic [ref=f2e206]:
        - generic [ref=f2e207]:
          - generic [ref=f2e208]:
            - generic [ref=f2e209]: Current Job Title
            - textbox [ref=f2e211]: QA
          - generic [ref=f2e212]:
            - generic [ref=f2e213]: Current Organization
            - textbox [ref=f2e215]: TESTORG
          - generic [ref=f2e216]:
            - generic [ref=f2e217]: Currently in Notice
            - checkbox [ref=f2e219]
        - generic [ref=f2e220]:
          - generic [ref=f2e221]:
            - generic [ref=f2e222]: Notice Period
            - spinbutton [ref=f2e224]: "50"
          - generic [ref=f2e225]:
            - generic [ref=f2e226]: Relevant Experience
            - textbox [ref=f2e228]: "10"
          - generic [ref=f2e229]:
            - generic [ref=f2e230]: Current CTC/Month
            - spinbutton [ref=f2e232]: "100000"
        - generic [ref=f2e233]:
          - generic [ref=f2e234]:
            - generic [ref=f2e235]: Expected CTC/Month
            - spinbutton [ref=f2e237]: "1500000"
          - generic [ref=f2e238]:
            - generic [ref=f2e239]: Last Working Day
            - generic [ref=f2e241]:
              - textbox "" [ref=f2e242]: 30/09/2026
              - generic [ref=f2e243]: 
        - button "Submit" [ref=f2e250] [cursor=pointer]
    - generic [ref=f2e253]:
      - generic [ref=f2e255]:
        - heading "Address information" [level=3] [ref=f2e257]
        - generic [ref=f2e258]:
          - generic [ref=f2e259] [cursor=pointer]: 
          - button "" [ref=f2e261] [cursor=pointer]
      - generic [ref=f2e265]:
        - generic [ref=f2e267]:
          - generic [ref=f2e268]: Address Line 1
          - textbox [ref=f2e271]: tester street
        - generic [ref=f2e272]:
          - generic [ref=f2e273]:
            - generic [ref=f2e274]: Country *
            - generic [ref=f2e278]:
              - combobox "Select Country" [ref=f2e279]:
                - option
                - option "Select Country"
                - option "Afghanistan"
                - option "India" [selected]
                - option "China"
                - option "Thailand"
              - combobox "India" [ref=f2e280] [cursor=pointer]
          - generic [ref=f2e284]:
            - generic [ref=f2e285]: State *
            - generic [ref=f2e289]:
              - combobox "Select State" [ref=f2e290]:
                - option
                - option "Select State"
                - option "Tamil Nadu" [selected]
                - option "Karnataka"
                - option "Andrapradesh"
                - option "Kerala"
                - option "New Delhi"
              - combobox "Tamil Nadu" [ref=f2e291] [cursor=pointer]
          - generic [ref=f2e295]:
            - generic [ref=f2e296]: City
            - textbox [ref=f2e298]: Coimbatore
        - generic [ref=f2e300]:
          - generic [ref=f2e301]: Postal Code
          - textbox [ref=f2e303]: "452638"
        - button "Submit" [ref=f2e308] [cursor=pointer]
    - generic [ref=f2e311]:
      - generic [ref=f2e313]:
        - heading "Professional Details" [level=3] [ref=f2e315]
        - generic [ref=f2e316]:
          - generic [ref=f2e317]: Add
          - generic [ref=f2e320] [cursor=pointer]: 
          - button "" [ref=f2e322] [cursor=pointer]
      - table [ref=f2e330]:
        - rowgroup [ref=f2e331]:
          - row [ref=f2e332]:
            - columnheader "#" [ref=f2e333]
            - columnheader "Actions" [ref=f2e334]
            - columnheader "Job Title" [ref=f2e335] [cursor=pointer]
            - columnheader "Company" [ref=f2e341] [cursor=pointer]
            - columnheader "Work Duration From" [ref=f2e347] [cursor=pointer]
            - columnheader "Work Duration To" [ref=f2e353] [cursor=pointer]
        - rowgroup [ref=f2e359]:
          - row [ref=f2e360]:
            - cell "1" [ref=f2e361]
            - cell [ref=f2e362]:
              - button "" [ref=f2e365] [cursor=pointer]
            - cell "QA TESTERF" [ref=f2e366]
            - cell "NOKIA" [ref=f2e367]
            - cell [ref=f2e368]
            - cell [ref=f2e369]
    - generic [ref=f2e372]:
      - generic [ref=f2e374]:
        - heading "Professional Registrations" [level=3] [ref=f2e376]
        - generic [ref=f2e377]:
          - generic [ref=f2e378]: Add
          - generic [ref=f2e381] [cursor=pointer]: 
          - button "" [ref=f2e383] [cursor=pointer]
      - table [ref=f2e391]:
        - rowgroup [ref=f2e392]:
          - row [ref=f2e393]:
            - columnheader "#" [ref=f2e394]
            - columnheader "Actions" [ref=f2e395]
            - columnheader "Title" [ref=f2e396] [cursor=pointer]
            - columnheader "Registration No" [ref=f2e402] [cursor=pointer]
            - columnheader "Year" [ref=f2e408] [cursor=pointer]
        - rowgroup [ref=f2e414]:
          - row [ref=f2e415]:
            - cell "1" [ref=f2e416]
            - cell [ref=f2e417]:
              - button "" [ref=f2e420] [cursor=pointer]
            - cell "QARegistration" [ref=f2e421]
            - cell "12345" [ref=f2e422]
            - cell "2026" [ref=f2e423]
    - generic [ref=f2e426]:
      - generic [ref=f2e428]:
        - heading "Educational Details" [level=3] [ref=f2e430]
        - generic [ref=f2e431]:
          - generic [ref=f2e432]: Add
          - generic [ref=f2e435] [cursor=pointer]: 
          - button "" [ref=f2e437] [cursor=pointer]
      - table [ref=f2e445]:
        - rowgroup [ref=f2e446]:
          - row [ref=f2e447]:
            - columnheader "#" [ref=f2e448]
            - columnheader "Actions" [ref=f2e449]
            - columnheader "Academic Level" [ref=f2e450] [cursor=pointer]
            - columnheader "Institute / School" [ref=f2e456] [cursor=pointer]
            - columnheader "Year of Passing" [ref=f2e462] [cursor=pointer]
            - columnheader "Currently pursuing" [ref=f2e468] [cursor=pointer]
        - rowgroup [ref=f2e474]:
          - row [ref=f2e475]:
            - cell "1" [ref=f2e476]
            - cell [ref=f2e477]:
              - button "" [ref=f2e480] [cursor=pointer]
            - cell "QQQQ" [ref=f2e481]
            - cell "test" [ref=f2e482]
            - cell "2010" [ref=f2e483]
            - cell "" [ref=f2e484]
    - generic [ref=f2e486]: "* *  "
    - generic [ref=f2e491]:
      - generic [ref=f2e493]:
        - heading "Professional Certificate Details" [level=3] [ref=f2e495]
        - generic [ref=f2e496]:
          - generic [ref=f2e497]: Add
          - generic [ref=f2e500] [cursor=pointer]: 
          - button "" [ref=f2e502] [cursor=pointer]
      - table [ref=f2e510]:
        - rowgroup [ref=f2e511]:
          - row [ref=f2e512]:
            - columnheader "#" [ref=f2e513]
            - columnheader "Actions" [ref=f2e514]
            - columnheader "Certification" [ref=f2e515] [cursor=pointer]
            - columnheader "Certified By(Institution Name)" [ref=f2e521] [cursor=pointer]
            - columnheader "year" [ref=f2e527] [cursor=pointer]
            - columnheader "Currently pursuing" [ref=f2e533] [cursor=pointer]
        - rowgroup [ref=f2e539]:
          - row [ref=f2e540]:
            - cell "1" [ref=f2e541]
            - cell [ref=f2e542]:
              - button "" [ref=f2e545] [cursor=pointer]
            - cell "QQWWEERR" [ref=f2e546]
            - cell "TESTERW" [ref=f2e547]
            - cell "2015" [ref=f2e548]
            - cell "" [ref=f2e549]
    - generic [ref=f2e551]:
      - generic [ref=f2e554]: "*"
      - generic [ref=f2e557]:
        - generic [ref=f2e560]: "* *"
        - generic [ref=f2e563]: "* *"
  - contentinfo [ref=f2e572]:
    - generic [ref=f2e573]:
      - generic [ref=f2e575]:
        - strong [ref=f2e576]: Copyright © 2026 tdesk.io.
        - text: All rights reserved.
      - generic [ref=f2e577]: Version 4.4.4
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import LoginPage from '../PageObjects/LoginPage.js';
  3  | import EditCanPage from '../PageObjects/EditCanPage.js';
  4  | import testData from '../TestData/testData.json' assert { type: 'json' };
  5  | 
  6  | class EditCandidateVal {
  7  |   constructor(page) {
  8  |     this.page = page;
  9  |     this.loginPage = new LoginPage(page);
  10 |     this.editCanPage = new EditCanPage(page);
  11 |   }
  12 | 
  13 |   async valEditCandidate() {
  14 |     const { username, password } = testData[0].data;
  15 | 
  16 |     console.log(`Using username: ${username} and password: ${password} for login validation.`);
  17 | 
  18 |     //Launch the URL
  19 |     await this.page.goto('https://hrmsdemo.tdesk.io/login');
  20 |     await this.page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded
  21 | 
  22 |     //Validate the UI elements are visible on the login page
  23 |     await expect(this.loginPage.headingLabel).toBeVisible();
  24 |     console.log('Heading label is visible.');
  25 |     await expect(this.loginPage.titleLabel).toBeVisible();
  26 |     console.log('Title label is visible.');
  27 |     await expect(this.loginPage.usernameInput).toBeVisible();
  28 |     console.log('Username input is visible.');
  29 |     await expect(this.loginPage.passwordInput).toBeVisible();
  30 |     console.log('Password input is visible.');
  31 |     await expect(this.loginPage.loginButton).toBeVisible();
  32 |     console.log('Login button is visible.');
  33 |     await expect(this.loginPage.rememberMeCheckbox).toBeVisible();
  34 |     console.log('Remember me checkbox is visible.');
  35 |     await expect(this.loginPage.forgotPasswordLink).toBeVisible();
  36 |     console.log('Forgot password link is visible.');
  37 | 
  38 |     //Validate the login functionality with the provided username and password
  39 |     await this.loginPage.usernameInput.fill(username);
  40 |     await this.page.waitForTimeout(1000);
  41 |     await this.loginPage.passwordInput.fill(password);
  42 |     await this.page.waitForTimeout(1000);
  43 |     await this.loginPage.loginButton.click();
  44 |     await this.page.waitForTimeout(4000);
  45 | 
  46 |     // Verify the successful login by checking for a specific element on the landing page after login if not place catch block to capture the error and log it
  47 |     try {
  48 |       await expect(this.loginPage.dashboardHeading).toBeVisible();
  49 |       console.log('Login successful, redirected to dashboard.');
  50 |     } catch (error) {
  51 |       await expect(this.loginPage.errorMessage).toBeVisible();
  52 |       const errMsg = await this.loginPage.errorMessage.textContent();
  53 |       console.error('Login failed with error message:', errMsg);
  54 |       throw new Error(`Login failed with error message: ${errMsg}`);
  55 |     }
  56 | 
  57 |     const editData = testData[0].editcandidate;
  58 | 
  59 |     await this.page.goto('https://hrmsdemo.tdesk.io/hr_process/3/p/97/baa3e08c-6888-46d5-b8e7-4a3b5637e6ec/r/495/659c5fe0-d75d-4c57-9571-258f8be319d5');
  60 |     await this.page.waitForTimeout(2000);
  61 |     //wait time after page load for this element
> 62 |     await this.page.waitForTimeout(2000);
     |                     ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  63 | 
  64 |     await expect(this.editCanPage.editCandidateDetailsText).toBeVisible();
  65 |     await expect(this.editCanPage.candidateNameText).toBeVisible();
  66 |     await expect(this.editCanPage.candidateSourceText).toBeVisible();
  67 |     await expect(this.editCanPage.mobile1Text).toBeVisible();
  68 | 
  69 |     await this.editCanPage.candidateNameInput.click();
  70 |     await this.page.waitForTimeout(500);
  71 |     await this.editCanPage.candidateNameInput.fill(editData.candidateName);
  72 |   }
  73 | 
  74 | }
  75 | 
  76 | export default EditCandidateVal;
  77 | 
```