import test, { expect } from "@playwright/test";
import { LoginPage, LoginPage } from "../pages/LoginPage";
import { RegisterPage} from "../pages/Register";

test('Navigation from Login to Register page',async({page})=>{

    const loginPage = new LoginPage(page);
    const registerPage = new RegisterPage(page);

    await loginPage.gotTo(); // Navigate to register page 
    await   registerPage.clickRegsiter(); // Click register button 

    await expect(page).toHaveURL(/register/) // verify url chnaged to register page 
}
)