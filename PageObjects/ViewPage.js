class ViewPage {
  constructor(page) {
    this.page = page;

    // XPath locators
    this.candidateName = this.page.locator("(//div[@class='form-element col-md-4 '])[1]");
    this.candidateCode = this.page.locator("(//div[@class='form-element col-md-4 '])[2]");
    this.candidateStatus = this.page.locator("(//div[@class='form-element col-md-4 '])[9]");
    this.candidateOwner = this.page.locator("(//div[@class='form-element col-md-4 '])[5]");
    this.candidateMobile1 = this.page.locator("(//div[@class='form-element col-md-4 '])[3]");
    this.candidateMobile2 = this.page.locator("(//div[@class='form-element col-md-4 '])[4]");
    this.candidateEmail = this.page.locator("(//div[@class='form-element col-md-4 '])[6]");
    this.candidateSecondaryEmail = this.page.locator("(//div[@class='form-element col-md-4 '])[7]");
  }
}

export default ViewPage;
