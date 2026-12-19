# Software Testing Test Cases

## 1. Introduction

This document contains sample test cases designed to verify the functionality of a web application. The test cases cover user login, registration, form validation, and navigation.

## 2. Test Case Details

### Module 1: User Login

| Test Case ID | Test Scenario | Test Steps | Expected Result |
|---|---|---|---|
| TC001 | Login with valid credentials | Enter a valid email and password, then click Login. | User successfully logs in. |
| TC002 | Login with incorrect password | Enter a valid email and incorrect password. | An appropriate error message appears. |
| TC003 | Login with empty fields | Leave email and password empty, then click Login. | Required-field validation appears. |
| TC004 | Login with invalid email format | Enter an invalid email format and a password. | Email validation message appears. |

### Module 2: User Registration

| Test Case ID | Test Scenario | Test Steps | Expected Result |
|---|---|---|---|
| TC005 | Register with valid details | Complete all required fields with valid information. | Account registration is successful. |
| TC006 | Register with missing information | Leave required fields empty and submit. | Required-field validation appears. |
| TC007 | Register with invalid email | Enter an invalid email format. | Email validation message appears. |

### Module 3: Form Validation

| Test Case ID | Test Scenario | Test Steps | Expected Result |
|---|---|---|---|
| TC008 | Submit a completed form | Enter valid information in all required fields and submit. | Form is submitted successfully. |
| TC009 | Submit an incomplete form | Leave one or more required fields empty and submit. | The application displays validation messages. |

### Module 4: Navigation

| Test Case ID | Test Scenario | Test Steps | Expected Result |
|---|---|---|---|
| TC010 | Navigate to the homepage | Click the Home navigation link. | Homepage is displayed. |
| TC011 | Navigate to the About page | Click the About navigation link. | About page is displayed. |
| TC012 | Navigate to the Contact page | Click the Contact navigation link. | Contact page is displayed. |

## 3. Test Execution Status

The following table is provided for recording test execution results.

| Test Case ID | Actual Result | Status |
|---|---|---|
| TC001–TC012 | To be recorded during execution. | Not Executed |

## 4. Conclusion

These test cases provide a structured way to verify common web application functions. They can be executed manually, with actual results recorded and any identified defects documented separately.

**Portfolio Note:** These are sample test cases prepared for learning and portfolio demonstration. They have not been executed against a live application. Test results should only be updated after actual testing.
