
import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/Register";

test('Register a new user', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const registerPage = new RegisterPage(page);

    // Step 1: Get registration data from environment variables
    const groupCode = process.env.GROUP_CODE;
    const username = process.env.REGISTER_USERNAME;
    const password = process.env.REGISTER_PASSWORD;
    const firstName = process.env.REGISTER_FIRST_NAME;
    const lastName = process.env.REGISTER_LAST_NAME;
    const zipCode = process.env.REGISTER_ZIP_CODE;
    const email = process.env.REGISTER_EMAIL;
    const phone = process.env.REGISTER_PHONE;
    const countryCode = process.env.REGISTER_COUNTRY_CODE || '977'
    const day = process.env.REGISTER_DOB_DAY || '16';
    const month = process.env.REGISTER_DOB_MONTH || 'September';
    const year = process.env.REGISTER_DOB_YEAR || '1994';


    console.log("DEBUG ENV VALUES:", {
    groupCode,
    username,
    password,
    firstName,
    lastName,
    zipCode,
    email,
    phone,
    countryCode,
    day,
    month,
    year
  });

    // Validate environment variables
    if (!groupCode || !username || !password ||
        !firstName || !lastName || !zipCode || !email || !phone ||!countryCode || !day || !month || !year) {
        throw new Error("Required environment variables are missing");
    }

    // Step 2: Navigate to application
    await loginPage.gotTo();

    // Step 3: Enter group code
    await loginPage.enterGroupCode(groupCode);

    // Step 4: Accept Terms and Privacy Policy
    await loginPage.acceptTermsAndPrivacy();

    // Step 5: Verify login page
    await expect(loginPage.usernameInput).toBeVisible();

    // Step 6: Click Register
    await registerPage.clickRegister();

    // Step 7: Verify registration page
    await expect(page).toHaveURL(/register/);

    // Step 8: Fill registration details
    await registerPage.fillRegistrationForm({
        username,
        password,
        confirmPassword: password,
        firstName,
        lastName,
        zipCode,
        email,
        phoneNumber: phone,
        countryCode: countryCode,
        day,
        month,
        year

    });

    // Step 9: Verify entered values
    await expect(registerPage.usernameInput).toHaveValue(username);
    await expect(registerPage.firstNameInput).toHaveValue(firstName);
    await expect(registerPage.lastNameInput).toHaveValue(lastName);
    await expect(registerPage.emailInput).toHaveValue(email);

    //  Phone number — normalize before comparing due to UI auto-formatting
    const actualPhone = await registerPage.phoneNumberInput.inputValue()
    expect(actualPhone.replace(/\D/g, '')).toBe(phone.replace(/\D/g, ''));
   
    // Step 10: Submit registration
    await registerPage.submitRegistration();

});
