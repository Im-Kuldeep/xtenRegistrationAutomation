# XTEN-AV Registration Automation Suite

This repository contains a robust test automation framework for the XTEN-AV registration process. It is built using **Playwright** with **JavaScript**.

## Features
- **Page Object Model:** Clean separation between page elements and test logic.
- **Robust Locators:** Strategic use of Regex and ARIA roles to handle tricky UI elements (like long dashes in error messages).
- **Error Handling:** Explicit handling of disabled buttons and intercepted pointer events.

## Test Scenarios Covered

| ID | Scenario | Description |
| :--- | :--- | :--- |
| **POS-01** | Full Registration | Completes Step 1  with valid data and  email. |
| **NEG-01** | Blank Submission | Verifies browser validation when clicking "Continue" with no data. |
| **NEG-02** | Invalid Email | Ensures the system catches emails missing the '@' or domain. |
| **NEG-03** | Password Complexity| Validates requirements (8-20 chars, special chars, etc.). |
| **NEG-05** | Short Phone Number| Verifies that 10 digits are required on Step 2. |
| **NEG-06** | Unchecked Terms | Ensures the user cannot proceed without agreeing to policies. |

**Setup & Execution:**
**1. Clone the repository:** git clone https://github.com/Im-Kuldeep/xtenRegistrationAutomation.git
cd xtenRegistrationAutomation

**2. Install dependencies:** npm install

**3. Install Playwright Browsers:** npx playwright install

**4. Run all tests:** npx playwright test --headed

**5. View HTML Report:** npx playwright show-report
