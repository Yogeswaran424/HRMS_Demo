class AddCanPage {
  constructor(page) {
    this.page = page;

    // XPath locators for ref
    this.headingLabel = this.page.locator("//*[@class='pt-4']");
    this.titleLabel = this.page.locator("//*[@class='pt-2']");
    this.usernameInput = this.page.locator("//*[@id='email']");
    this.passwordInput = this.page.locator("//*[@id='password']");
    this.loginButton = this.page.locator("//button[@type='submit']");
    this.rememberMeCheckbox = this.page.locator("//label[@for='remember_me']");
    this.forgotPasswordLink = this.page.locator("//a[@class='login_pwd']");
    this.errorMessage = this.page.locator("//p[@class='text-danger error_msg']");
    this.dashboardHeading = this.page.locator("//h1[contains(., 'Dashboard')]");

    //dashboard seection locators
    this.hrprocess = this.page.locator("//h5[contains(., 'HR Process')]");
    this.candidatetyHead = this.page.locator("//h3[@class='card-title']");//two times

    //AddCandidate locators
    this.addCandidateButton = this.page.locator("//*[@data-content='Add Candidate']");
    //card title
    this.canNamelabel = this.page.locator('//label[contains(., "Candidate Name")]');
    this.canNameInput = this.page.locator('//*[@id="form_element.candidate_name"]');
    this.canSourceLabel = this.page.locator('//label[contains(., "Candidate Source")]');
    this.canSourceDropdown = this.page.locator('//*[@id="form_element.candidate_source_id"]');
    this.referralLabel = this.page.locator('//label[contains(., "Referal")]');

    // Add candidate flow locators
    this.widgetUserHeader = this.page.locator('.widget-user-header');
    this.candidatesHeading = this.page.getByRole('heading', { name: 'Candidates' });
    this.pageSection = this.page.locator('section');
    this.addCandidateLink = this.page.getByRole('link', { description: 'Add Candidate', exact: true });
    this.headerButton = this.page.locator('#header-btn');
    this.addCandidateHeading = this.page.getByRole('heading', { name: 'Add Candidate' });
    this.section119 = this.page.locator('#section119');
    this.candidateNameText = this.page.getByText('Candidate Name');
    this.candidateSourceText = this.page.getByText('Candidate Source', { exact: true });
    this.referralEmployeeText = this.page.getByText('Referal Employee', { exact: true });
    this.mobile1Text = this.page.getByText('Mobile 1');
    this.mobile2Text = this.page.getByText('Mobile 2');
    this.expYearsText = this.page.getByText('Experience in Years');
    this.expMonthsText = this.page.getByText('Experience in Months');
    this.emailText = this.page.getByText('Email', { exact: true });
    this.secondaryEmailText = this.page.getByText('Secondary Email');
    this.candidateStatusText = this.page.getByText('Candidate Status', { exact: true });
    this.currentJobTitleText = this.page.getByText('Current Job Title');
    this.currentOrganizationText = this.page.getByText('Current Organization');
    this.currentlyInNoticeText = this.page.getByText('Currently in Notice');
    this.lastWorkingDayText = this.page.getByText('Last Working Day');
    this.noticePeriodText = this.page.getByText('Notice Period', { exact: true });
    this.relevantExperienceText = this.page.getByText('Relevant Experience');
    this.currentCTCText = this.page.getByText('Current CTC/Month');
    this.expectedCTCText = this.page.getByText('Expected CTC/Month');
    this.resumeText = this.page.getByText('Resume');

    this.candidateNameInput = this.page.locator('[id="form_element.candidate_name"]');
    this.candidateSourceButton = this.page.locator('button').filter({ hasText: 'Select Candidate Source' });
    this.candidateSourceOption = this.page.locator('#bs-select-1-5');
    this.referralEmployeeButton = this.page.locator('button').filter({ hasText: 'Select Referal Employee' });
    this.referralEmployeeOption = this.page.locator('#bs-select-2-4');
    this.mobile1Input = this.page.locator('[id="form_element.mobile_1"]');
    this.mobile2Input = this.page.locator('[id="form_element.mobile_2"]');
    this.expYearsInput = this.page.locator('[id="form_element.experience_in_years"]');
    this.expMonthsInput = this.page.locator('[id="form_element.experience_in_months"]');
    this.emailInput = this.page.locator('[id="form_element.email"]');
    this.secondaryEmailInput = this.page.locator('[id="form_element.secondary_email"]');
    this.prospectCombo = this.page.getByRole('combobox', { name: 'Prospect' });
    this.prospectOption = this.page.locator('#bs-select-3-8');
    this.currentJobTitleInput = this.page.locator('[id="form_element.current_job_title"]');
    this.currentOrganizationInput = this.page.locator('[id="form_element.current_organization"]');
    this.currentlyInNoticeCheckbox = this.page.locator('[id="form_element.currently_in_notice"]');
    this.lastWorkingDayInput = this.page.locator('[id="form_element.last_working_day"]');
    this.calendarNextMonth = this.page.getByRole('columnheader', { name: ' Next Month' });
    this.calendarDay30 = this.page.getByRole('cell', { name: '30' }).nth(1);
    this.noticePeriodInput = this.page.locator('[id="form_element.notice_period"]');
    this.relevantExperienceInput = this.page.locator('[id="form_element.relevant_experience"]');
    this.currentCTCInput = this.page.locator('[id="form_element.current_ctcmonth"]');
    this.expectedCTCInput = this.page.locator('[id="form_element.expected_ctcmonth"]');
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });
    this.editCandidateDetailsText = this.page.getByText('Edit Candidate Details');
    this.basicDetailsHeading = this.page.getByRole('heading', { name: 'Basic Details' });
    this.candidateDetailsHeading = this.page.getByRole('heading', { name: 'Candidate Details' });
    this.section120SubmitButton = this.page.locator('#section120').getByRole('button', { name: 'Submit' });
    this.certificateTitleInput = this.page.locator('input[name="form_element_title545"]');
    this.certificateCertifiedByInput = this.page.locator('[id="form_element.certified_by"]');
    this.certificateYearInput = this.page.locator('input[name="form_element_year554"]');
    this.certificateModal = this.page.locator('#modal_section_182');
    this.certificateSubmitButton = this.certificateModal.getByRole('button', { name: 'Submit' });
    this.addedCandidateText = this.page.getByText('TESTERQAWE');

  }
}

export default AddCanPage;
