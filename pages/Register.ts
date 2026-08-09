import { Locator, Page} from "@playwright/test";

export class RegisterPage {
    readonly page:Page;
    readonly  registerButton: Locator


constructor(page:Page){
    this.page = page 
    this.registerButton = page.locator('[data-testid="register-button"]')

}

async clickRegsiter(){
    await this.registerButton.click()
}

}