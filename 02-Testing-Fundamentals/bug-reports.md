# Software Testing Bug Reports

## 1. Introduction

This document demonstrates sample bug reports for common web application issues. Each report includes a description, steps to reproduce, expected results, actual results, and severity.

**Important:** The following are hypothetical examples for portfolio demonstration. They are not confirmed defects from a real application.

## 2. Sample Bug Reports

### Bug Report 001 — Login Button Does Not Respond

| Field | Details |
|---|---|
| Bug ID | BUG001 |
| Module | User Login |
| Title | Login button does not respond after clicking |
| Severity | Major |
| Priority | High |
| Status | Open |

**Description:**  
The login button does not respond when the user clicks it after entering valid credentials.

**Steps to Reproduce:**
1. Open the login page.
2. Enter valid email and password.
3. Click the Login button.

**Expected Result:**  
The user should be logged into the application.

**Actual Result:**  
The application does not respond to the click.

### Bug Report 002 — Incorrect Email Validation

| Field | Details |
|---|---|
| Bug ID | BUG002 |
| Module | User Registration |
| Title | Invalid email format is accepted |
| Severity | Medium |
| Priority | Medium |
| Status | Open |

**Description:**  
The registration form accepts an incorrectly formatted email address.

**Steps to Reproduce:**
1. Open the registration page.
2. Enter an invalid email format.
3. Complete the other required fields.
4. Click Register.

**Expected Result:**  
The application should display an email validation message.

**Actual Result:**  
The application accepts the invalid email format.

### Bug Report 003 — Required Field Validation Missing

| Field | Details |
|---|---|
| Bug ID | BUG003 |
| Module | Form Submission |
| Title | Form can be submitted with missing required information |
| Severity | Major |
| Priority | High |
| Status | Open |

**Description:**  
The form allows submission even when required fields are empty.

**Steps to Reproduce:**
1. Open the form page.
2. Leave required fields empty.
3. Click Submit.

**Expected Result:**  
The application should prevent submission and display validation messages.

**Actual Result:**  
The form is submitted without the required information.

## 3. Bug Severity Classification

| Severity | Description |
|---|---|
| Critical | A major system failure that prevents essential operations. |
| Major | An important function does not work correctly. |
| Medium | A function works incorrectly but has a workaround. |
| Minor | A small issue with limited impact, such as a visual problem. |

## 4. Conclusion

Bug reporting helps developers understand, investigate, and resolve software issues. Clear documentation supports effective communication and improves software quality.

**Portfolio Note:** These are hypothetical bug report examples created for learning and portfolio demonstration. They must not be presented as defects discovered through actual testing.
