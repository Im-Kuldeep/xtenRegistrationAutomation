// pages/RegistrationPage.js
export class RegistrationPage {
    constructor(page) {
        this.page = page;

        this.nameInput = page.locator('#username');
        this.emailInput = page.locator('#user-email');
        this.orgInput = page.locator('#organisation-name');
        this.passwordInput = page.locator('#id_password1');
        this.termsCheckbox = page.getByLabel('I agree to the', { exact: false });
        this.continueBtn = page.locator('#continueBtn');

        this.countryDropdown = page.locator('#id_country');
        this.stateDropdown = page.locator('#id_state');
        this.phoneInput = page.locator('#phone');
        this.signUpTextCheckbox = page.locator('#signupText');
        this.registerBtn = page.locator('#register_button');
    }

    async navigate() {
    await this.page.goto('https://app.xtenav.com/register', 
        { 
        waitUntil: 'domcontentloaded', 
        timeout: 60000 // Increase to 60 seconds just for the initial page load
        });
    }

    async fillStepOne(name, email, org, password) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.orgInput.fill(org);
        await this.passwordInput.fill(password);
        await this.termsCheckbox.check(); 
        await this.continueBtn.click();
    }
}