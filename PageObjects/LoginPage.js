class LoginPage {
  constructor(page) {
    this.page = page;

    // XPath locators
    this.headingLabel = this.page.locator("//*[@class='pt-4']");
    this.titleLabel = this.page.locator("//*[@class='pt-2']");
    this.usernameInput = this.page.locator("//*[@id='email']");
    this.passwordInput = this.page.locator("//*[@id='password']");
    this.loginButton = this.page.locator("//button[@type='submit']");
    this.rememberMeCheckbox = this.page.locator("//label[@for='remember_me']");
    this.forgotPasswordLink = this.page.locator("//a[@class='login_pwd']");
    this.errorMessage = this.page.locator("//p[@class='text-danger error_msg']");
    this.dashboardHeading = this.page.locator("//h1[contains(., 'Dashboard')]");
  
  }
}

export default LoginPage;
