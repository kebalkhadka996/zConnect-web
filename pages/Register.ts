
import { Locator, Page } from "@playwright/test";

export class RegisterPage {
  readonly page: Page;
  readonly registerButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly zipCodeInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dateOfBirthButton: Locator;
  readonly emailInput: Locator;
  readonly countryCodeSelector: Locator;
  readonly phoneNumberInput: Locator;
  readonly submitButton: Locator;


  constructor(page: Page) {
    this.page = page;

    this.registerButton = page.locator('[data-testid="register-button"]');
    this.usernameInput = page.locator('[data-testid="register-username-input"]');
    this.passwordInput = page.locator('[data-testid="register-password-input"]');
    this.confirmPasswordInput = page.locator('[data-testid="register-confirm-password-input"]');
    this.firstNameInput = page.locator('[data-testid="register-firstname-input"]');
    this.lastNameInput = page.locator('[data-testid="register-lastname-input"]');
    this.zipCodeInput =page.locator('[data-testid="register-zip-code-input"]');
    this.dateOfBirthButton = page.locator('button[aria-haspopup="dialog"]').first();
    this.emailInput = page.locator('[data-testid="register-email-input"]');
    this.countryCodeSelector = page.getByRole('button', {
      name: 'Select country for phone number'
    });
    this.phoneNumberInput = page.locator('[data-testid="register-phone-number-input"]');
    this.submitButton = page.locator('[data-testid="register-submit-button"]');
  }

  // Click Register button
  async clickRegister() {
    await this.registerButton.click();
  }

  // Fill personal details
  async fillPersonalDetails(firstName: string, lastName: string, zipCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.fill(zipCode);

  }

  // Fill login credentials
  async fillCredentials(
    username: string,
    password: string,
    confirmPassword: string,
  ) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);
  }

  // Select date of birth
async selectDateOfBirth(day: string, month: string, year: string) {
  await this.dateOfBirthButton.click();

  // Step 1: Select Year
  await this.page.getByRole('combobox', { name: 'Year' }).click();
  await this.page.getByRole('option', { name: year, exact: true }).click();

  // Step 2: Select Month
  await this.page.getByRole('combobox', { name: 'Month' }).click();
  await this.page.getByRole('option', { name: month, exact: true }).click();

  // Step 3: Select Day (exclude "day-outside" overflow days, match exact number)
  await this.page
    .locator('button[name="day"]:not(.day-outside)', {
      hasText: new RegExp(`^${day}$`)
    })
    .click();
}
  // Fill contact details
  async fillContactDetails(
    email: string,
    countryCode: string,
    phoneNumber: string
  ) {
    await this.emailInput.fill(email);

    // Select country code
    await this.countryCodeSelector.click();

    await this.page.getByText(`+${countryCode}`, {
      exact: true
    }).click();

    // Enter phone number
    await this.phoneNumberInput.fill(phoneNumber);
  }


  // Fill complete registration form
  async fillRegistrationForm(data: {
    username: string;
    password: string;
    confirmPassword: string;
    firstName: string;
    lastName: string;
    zipCode: string;
    email: string;
    countryCode: string;
    phoneNumber: string;
    day: string,
    month: string,
    year:string
  }) {
    await this.fillCredentials(
      data.username,
      data.password,
      data.confirmPassword
    );

    await this.fillPersonalDetails(
      data.firstName,
      data.lastName,
      data.zipCode
    );

    await this.fillContactDetails(
      data.email,
      data.countryCode,
      data.phoneNumber
    );
    await this.selectDateOfBirth(
      data.day, 
      data.month, 
      data.year
    );

  }

  // Submit registration
  async submitRegistration() {
    await this.submitButton.click();
  }
}
