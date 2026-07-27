import {Page,Locator} from '@playwright/test'

export class LoginPage{
    readonly page: Page;
    readonly groupCodeInput: Locator;
    readonly groupButton: Locator;
    readonly termsAndConditionsCheckbox: Locator;
    readonly privacyPolicyCheckbox: Locator;
    readonly agreeButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    // readonly errorMessage: Locator;

constructor(page:Page){
    this.page = page;
    this.groupCodeInput = page.locator('[data-testid="group-code-input"]');
    this.groupButton = page.locator('[data-testid="verify-group-button"]');
    this.termsAndConditionsCheckbox = page.locator('[data-testid="terms-and-conditions"]');
    this.privacyPolicyCheckbox = page.locator('[data-testid="privacy-policy"]');
    this.agreeButton = page.locator('[data-testid="agree-button"]');
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');    
    this.loginButton = page.locator('[data-testid="login-button"]');
}

async gotTo(){
    await this.page.goto('/')
}
async enterGroupCode(groupCode: string) {
    await this.groupCodeInput.fill(groupCode);
    await this.groupButton.click();
  }

  async acceptTermsAndPrivacy() {
    await this.termsAndConditionsCheckbox.check();
    await this.privacyPolicyCheckbox.check();
    await this.agreeButton.click();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}




