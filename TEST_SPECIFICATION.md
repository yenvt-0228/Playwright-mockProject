# Test Specification: User Registration Feature

## Page Under Test
**URL:** https://parabank.parasoft.com/parabank/register.htm

**Description:** ParaBank user registration page allows new users to create an account with personal and address information.

---

## Test Scenario 1: Successful User Registration

**Description:** Verify that users can successfully register with valid data

### TC01: Register user with valid required fields

**Objective:** Verify successful registration when all required fields are filled with valid data

**Pre-conditions:**
- Navigate to registration page
- No user is currently logged in

**Test Steps:**
1. Navigate to https://parabank.parasoft.com/parabank/register.htm
2. Fill in First Name: "John"
3. Fill in Last Name: "Doe"
4. Fill in Address: "123 Main Street"
5. Fill in City: "New York"
6. Fill in State: "NY"
7. Fill in Zip Code: "10001"
8. Fill in SSN: "123-45-6789"
9. Fill in Username: "johndoe" + timestamp
10. Fill in Password: "Password123"
11. Fill in Confirm Password: "Password123"
12. Click "Register" button

**Expected Results:**
1. Registration is successful
2. Success message "Your account was created successfully. You are now logged in." is displayed
3. User is redirected to account overview page
4. URL contains confirmation of successful registration

**Test Data:**
- Valid string for names (2-50 characters)
- Valid address format
- Valid US state abbreviation
- Valid 5-digit zip code
- Valid SSN format
- Unique username (to avoid conflicts)
- Password meeting requirements

---

### TC02: Register user with all fields filled (including optional fields)

**Objective:** Verify successful registration when all fields including optional phone number are filled

**Pre-conditions:**
- Navigate to registration page
- No user is currently logged in

**Test Steps:**
1. Navigate to registration page
2. Fill in all required fields (as in TC01)
3. Additionally fill in Phone: "555-1234"
4. Click "Register" button

**Expected Results:**
1. Registration is successful
2. Success message is displayed
3. All entered information is correctly saved
4. Phone number is recorded (can be verified in profile if accessible)

**Test Data:**
- Same as TC01 plus
- Valid phone number format

---

## Test Scenario 2: Form Validation - Required Fields

**Description:** Verify that form validations work correctly for missing required inputs

### TC03: Empty required fields validation - First Name

**Objective:** Verify validation error when First Name field is left empty

**Pre-conditions:**
- Navigate to registration page

**Test Steps:**
1. Navigate to registration page
2. Leave First Name field empty
3. Fill in all other required fields with valid data
4. Click "Register" button

**Expected Results:**
1. Error message "First name is required." is displayed under First Name field
2. Form submission is prevented
3. User remains on registration page
4. Other fields retain their values

**Validation Message:** "First name is required."

---

### TC04: Empty required fields validation - Username

**Objective:** Verify validation error when Username field is left empty

**Pre-conditions:**
- Navigate to registration page

**Test Steps:**
1. Navigate to registration page
2. Fill in all fields except Username
3. Leave Username field empty
4. Click "Register" button

**Expected Results:**
1. Error message "Username is required." is displayed
2. Form submission is prevented
3. User remains on registration page
4. Focus moves to Username field

**Validation Message:** "Username is required."

---

### TC05: Password confirmation mismatch validation

**Objective:** Verify validation error when password and confirm password don't match

**Pre-conditions:**
- Navigate to registration page

**Test Steps:**
1. Navigate to registration page
2. Fill in all required fields with valid data
3. Enter Password: "Password123"
4. Enter Confirm Password: "DifferentPassword456"
5. Click "Register" button

**Expected Results:**
1. Error message "Passwords did not match." is displayed
2. Form submission is prevented
3. User remains on registration page
4. Password fields may be cleared (depending on implementation)

**Validation Message:** "Passwords did not match."

---

## Test Scenario 3: Form Validation - Multiple Empty Fields

**Description:** Verify that multiple validation errors are displayed when multiple required fields are empty

### TC06: Multiple empty required fields validation

**Objective:** Verify that all validation errors are displayed when multiple required fields are empty

**Pre-conditions:**
- Navigate to registration page

**Test Steps:**
1. Navigate to registration page
2. Leave First Name, Last Name, and Address fields empty
3. Fill in only City: "New York"
4. Leave other required fields empty
5. Click "Register" button

**Expected Results:**
1. Multiple error messages are displayed:
   - "First name is required."
   - "Last name is required."
   - "Address is required."
   - "State is required."
   - "Zip Code is required."
   - "Social Security Number is required."
   - "Username is required."
   - "Password is required."
   - "Password confirmation is required."
2. Form submission is prevented
3. All error messages are visible on the page
4. User remains on registration page

---

## Test Scenario 4: XPath and CSS Selectors

**Description:** Verify that both XPath and CSS selectors work correctly for form interaction

### TC07: Fill and submit form using mixed selectors (XPath and CSS)

**Objective:** Verify form can be filled using both XPath and CSS selectors

**Pre-conditions:**
- Navigate to registration page

**Test Steps:**
1. Navigate to registration page
2. Use XPath selector to fill First Name
3. Use XPath selector to fill Last Name
4. Use CSS selector to fill Address
5. Use CSS selector to fill other required fields
6. Use XPath selector to fill Username
7. Use CSS selector to click Register button

**Expected Results:**
1. All fields are filled correctly regardless of selector type used
2. Form submission works with both selector types
3. Registration is successful

**Technical Verification:**
- XPath selectors work: `//input[@id='customer.firstName']`
- CSS selectors work: `#customer\\.firstName`
- Both selector types can be used interchangeably

---

## Additional Test Cases (Bonus)

### TC08: Empty all fields validation

**Objective:** Verify behavior when form is submitted completely empty

**Test Steps:**
1. Navigate to registration page
2. Click "Register" button without filling any fields

**Expected Results:**
1. All required field error messages are displayed
2. Form submission is prevented

---

### TC09: Special characters in name fields

**Objective:** Verify handling of special characters in name fields

**Test Steps:**
1. Fill First Name with special characters: "John@#$"
2. Fill other required fields with valid data
3. Click "Register" button

**Expected Results:**
1. Either registration succeeds (if special chars allowed) or
2. Validation error for invalid characters is shown

---

## Test Hooks Implementation

**beforeEach:**
- Navigate to registration page
- Clear browser cookies/storage if needed
- Initialize page objects

**afterEach:**
- Take screenshot on failure
- Clear form data
- Log test results

**afterAll:**
- Generate test report
- Close browser
