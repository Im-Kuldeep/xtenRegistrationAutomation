import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';

test.describe('XTEN-AV Registration Full Flow', () => {
    let regPage;

    test.beforeEach(async ({ page }) => {
        regPage = new RegistrationPage(page);
        await regPage.navigate();
    });

    // 1. POSITIVE: COMPLETE SUCCESSFUL FLOW
    test('POS-01: Complete Registration Flow (Step 1 & 2)', async () => {
       const uniqueEmail = `mmxtest22@gmail.com`;

        await regPage.nameInput.fill('Test user');
        await regPage.emailInput.fill(uniqueEmail);
        await regPage.orgInput.fill('Automation Labs');
        await regPage.passwordInput.fill('SecurePass123!');
        await regPage.termsCheckbox.check();
        await regPage.continueBtn.click();

        // Step 2 Validation 
        await expect(regPage.phoneInput).toBeVisible({ timeout: 10000 });
        await regPage.countryDropdown.selectOption('India');
        await regPage.stateDropdown.selectOption('Delhi');
        await regPage.phoneInput.fill('9876543210');
        
        await regPage.registerBtn.click();
        
    });

    // 2. NEGATIVE: EMPTY FORM 
test('NEG-01: Empty Form Submission', async () => {
    
    await regPage.continueBtn.click({ force: true });
    await expect(regPage.phoneInput).toBeHidden();
    const validationMsg = await regPage.nameInput.evaluate(el => el.validationMessage);
    expect(validationMsg).not.toBe('');
});

    // 3. NEGATIVE: INVALID EMAIL 
    test('NEG-02: Invalid Email Format', async () => {
        await regPage.nameInput.fill('Test User');
        await regPage.orgInput.fill('Test Org');
        await regPage.passwordInput.fill('Password123!');
        await regPage.termsCheckbox.check();
        await regPage.emailInput.fill('not-an-email');
        
        await regPage.continueBtn.click({ force: true });

        const validationMsg = await regPage.emailInput.evaluate(el => el.validationMessage);
        expect(validationMsg).not.toBe('');
    });

  // 4. NEGATIVE: WEAK PASSWORD
test('NEG-03: Password Complexity Validation', async ({ page }) => {
    // 1. Fill all details as the site requires them to be present for validation
    await regPage.nameInput.fill('Test User');
    await regPage.emailInput.fill('mmxtest22@gmail.com');
    await regPage.orgInput.fill('Test Org');
    await regPage.termsCheckbox.check();
    await regPage.passwordInput.fill('12345');
    await regPage.continueBtn.click();
    const error = page.getByText(/include uppercase, lowercase, number & special character/i);
    await expect(error).toBeVisible({ timeout: 7000 });
});

    // 5. NEGATIVE: SHORT PHONE NUMBER 
    test('NEG-05: Phone Number Less Than 10 Digits', async ({ page }) => {
        // Fill Step 1 to reach Step 2
        await regPage.nameInput.fill('Test User');
        await regPage.emailInput.fill('mmxtest22@gmail.com');
        await regPage.orgInput.fill('QA Corp');
        await regPage.passwordInput.fill('Pass123!@#');
        await regPage.termsCheckbox.check();
        await regPage.continueBtn.click();

        await expect(regPage.phoneInput).toBeVisible();
        await regPage.phoneInput.fill('12345'); // Invalid length 
        await regPage.registerBtn.click();
        
        
        const error = page.getByText(/please enter a valid contact number/i);
        await expect(error).toBeVisible();
    });

    // 6. NEGATIVE: TERMS NOT CHECKED 
   test('NEG-06: Terms & Conditions Not Checked', async () => {
    await regPage.nameInput.fill('Test User');
    await regPage.emailInput.fill('mmxtest22@gmail.com');
    await regPage.orgInput.fill('Org Name');
    await regPage.passwordInput.fill('Pass123!@#');

    // Initially disabled
    await expect(regPage.continueBtn).toHaveClass(/disabled/);
    await expect(regPage.phoneInput).toBeHidden();

    // Enable flow
    await regPage.termsCheckbox.check();

    // Wait for UI update
    await expect(regPage.continueBtn).not.toHaveClass(/disabled/);

    // Now safe to click
    await regPage.continueBtn.click();

    // Verify next step
    await expect(regPage.phoneInput).toBeVisible();
});
});