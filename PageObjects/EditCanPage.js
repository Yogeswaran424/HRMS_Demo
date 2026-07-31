class EditCanPage {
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

    // Edit Candidate locators
    this.hrprocess = this.page.locator("//h5[contains(., 'HR Process')]");
    this.editCandidateActionButton = this.page.locator('//button[@class="btn btn-sm btn-primary fa fa-bars"]');
    this.editCandidateLink = this.page.getByRole('link', { name: 'Edit Candidate' });
    this.editCandidateDetailsText = this.page.getByText('Edit Candidate Details');
    this.candidateNameText = this.page.getByText('Candidate Name');
    this.candidateSourceText = this.page.getByText('Candidate Source', { exact: true });
    this.mobile1Text = this.page.getByText('Mobile 1');
    this.candidateNameInput = this.page.locator('[id="form_element.candidate_name"]');
    this.candidateSourceCombo = this.page.getByRole('combobox', { name: 'LinkedIn' });
    this.candidateSourceOption = this.page.locator('#bs-select-1-7');
    this.section120SubmitButton = this.page.locator('#section120').getByRole('button', { name: 'Submit' });

  }
}

export default EditCanPage;
