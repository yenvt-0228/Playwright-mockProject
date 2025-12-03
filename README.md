# Playwright Mock Project - User Registration Testing

## 📋 Tổng quan dự án

Dự án automation test cho trang đăng ký người dùng của ParaBank sử dụng Playwright với TypeScript. Dự án áp dụng Page Object Model (POM), fixtures, và các best practices trong test automation.

## 🎯 Mục tiêu

- ✅ Viết test cho 1 màn hình với tối thiểu 5 test cases
- ✅ Áp dụng selectors (XPath và CSS)
- ✅ Sử dụng assertions để verify kết quả
- ✅ Sử dụng hooks (beforeEach, afterEach)
- ✅ Có test cases thao tác với form
- ✅ Sử dụng POM structure
- ✅ Sử dụng fixture pattern

## 🏗️ Cấu trúc dự án

```
Playwright-mockProject/
├── pages/                      # Page Object Models
│   ├── BasePage.ts            # Base class cho tất cả pages
│   └── RegistrationPage.ts    # POM cho registration page
├── fixtures/                   # Test fixtures
│   └── pageFixtures.ts        # Custom fixtures cho page objects
├── tests/                      # Test files
│   └── registration.spec.ts   # Test cases cho registration feature
├── screenshots/               # Screenshots khi test fail (auto-generated)
├── playwright.config.ts       # Playwright configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Dependencies
├── TEST_SPECIFICATION.md     # Chi tiết test specification
└── README.md                 # Tài liệu này
```

## 🚀 Cài đặt

### Yêu cầu
- Node.js (version 16 hoặc cao hơn)
- npm hoặc yarn

### Các bước cài đặt

1. Clone repository:
```bash
cd /Users/vu.thi.yen/Documents/Playwright-mockProject
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Cài đặt Playwright browsers:
```bash
npx playwright install
```

## 📝 Test Cases

Dự án bao gồm **8 test cases** được tổ chức thành 4 test scenarios:

### Scenario 1: Successful User Registration (2 TCs)
- **TC01**: Đăng ký với các trường bắt buộc
- **TC02**: Đăng ký với tất cả các trường (bao gồm optional fields)

### Scenario 2: Form Validation - Required Fields (3 TCs)
- **TC03**: Validation khi để trống First Name
- **TC04**: Validation khi để trống Username
- **TC05**: Validation khi password không khớp

### Scenario 3: Multiple Empty Fields Validation (1 TC)
- **TC06**: Validation khi nhiều trường bị để trống

### Scenario 4: XPath và CSS Selectors (1 TC)
- **TC07**: Sử dụng kết hợp XPath và CSS selectors

### Additional Test Cases (1 TC)
- **TC08**: Submit form hoàn toàn trống

Chi tiết đầy đủ xem tại [TEST_SPECIFICATION.md](./TEST_SPECIFICATION.md)

## 🎪 Chạy Tests

### Chạy tất cả tests
```bash
npm test
```

### Chạy tests với UI mode
```bash
npm run test:ui
```

### Chạy tests ở chế độ headed (xem browser)
```bash
npm run test:headed
```

### Chạy tests ở debug mode
```bash
npm run test:debug
```

### Chạy specific test file
```bash
npm run test:registration
```

### Xem test report
```bash
npm run report
```

## 🏛️ Page Object Model (POM)

### BasePage.ts
Base class chứa các methods chung:
- `goto()` - Navigate đến URL
- `fillInput()` - Fill input với CSS selector
- `fillInputByXPath()` - Fill input với XPath selector
- `click()` - Click element với CSS selector
- `clickByXPath()` - Click element với XPath selector
- `getText()` - Lấy text content
- `isVisible()` - Kiểm tra element visible
- `waitForElement()` - Đợi element xuất hiện

### RegistrationPage.ts
Specific page object cho registration page:

**Properties:**
- Locators cho tất cả form fields
- XPath và CSS selectors

**Methods:**
- `navigateToRegistrationPage()` - Navigate đến trang đăng ký
- `fillRequiredFields()` - Fill các trường bắt buộc
- `fillAllFields()` - Fill tất cả các trường
- `clickRegister()` - Click button đăng ký
- `getFieldErrorMessage()` - Lấy error message của field
- `getSuccessMessage()` - Lấy success message
- `isRegistrationSuccessful()` - Kiểm tra đăng ký thành công

## 🔧 Fixtures

Custom fixtures trong `pageFixtures.ts`:
```typescript
export const test = base.extend<MyFixtures>({
  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);
    await use(registrationPage);
  },
});
```

Sử dụng trong tests:
```typescript
test('Test name', async ({ registrationPage }) => {
  // registrationPage sẵn sàng sử dụng
});
```

## 🎣 Hooks

### beforeEach
```typescript
test.beforeEach(async ({ registrationPage }) => {
  await registrationPage.navigateToRegistrationPage();
  await registrationPage.page.waitForLoadState('networkidle');
});
```
- Navigate đến registration page trước mỗi test
- Đợi page load xong

### afterEach
```typescript
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({ 
      path: `screenshots/failure-${testInfo.title}-${Date.now()}.png`,
      fullPage: true 
    });
  }
});
```
- Tự động chụp screenshot khi test fail
- Lưu vào folder `screenshots/`

## 🎯 Selectors

### CSS Selectors
```typescript
this.firstNameInput = page.locator('#customer\\.firstName');
this.usernameInput = page.locator('#customer\\.username');
this.registerButton = page.locator('input[value="Register"]');
```

### XPath Selectors
```typescript
readonly firstNameInputXPath = "//input[@id='customer.firstName']";
readonly usernameInputXPath = "//input[@id='customer.username']";
readonly registerButtonXPath = "//input[@value='Register']";
```

## ✅ Assertions

Dự án sử dụng Playwright assertions:

```typescript
// Text assertions
expect(successMessage).toContain('Welcome');
expect(errorMessage).toContain('First name is required');

// Boolean assertions
expect(isSuccessful).toBeTruthy();
expect(hasError).toBeTruthy();

// URL assertions
expect(currentUrl).toContain('register.htm');

// Number assertions
expect(allErrors.length).toBeGreaterThan(0);
```

## 📊 Test Report

Sau khi chạy tests, HTML report tự động được tạo. Xem report:
```bash
npm run report
```

Report bao gồm:
- Tổng quan kết quả tests
- Chi tiết từng test case
- Screenshots của failures
- Execution time
- Trace files cho debugging

## 🛠️ Configuration

### playwright.config.ts
```typescript
- baseURL: 'https://parabank.parasoft.com'
- trace: 'on-first-retry'
- screenshot: 'only-on-failure'
- video: 'retain-on-failure'
- actionTimeout: 10000
```

### Browsers
Tests chạy trên 3 browsers:
- Chromium
- Firefox
- WebKit (Safari)

## 📚 Test Data Management

Test data được quản lý trong helper functions:
```typescript
function generateUniqueUsername(): string {
  return `user_${Date.now()}`;
}

function getValidRegistrationData() {
  return {
    firstName: 'John',
    lastName: 'Doe',
    // ... other fields
  };
}
```

## 🎓 Best Practices Được Áp Dụng

1. **Page Object Model**: Tách biệt logic UI và test logic
2. **Fixtures**: Reusable test setup
3. **Hooks**: Setup và cleanup tự động
4. **Multiple Selectors**: Sử dụng cả XPath và CSS
5. **Explicit Waits**: Đợi elements một cách explicit
6. **Screenshot on Failure**: Tự động capture evidence
7. **Unique Test Data**: Tránh conflicts giữa test runs
8. **Clear Assertions**: Assertions rõ ràng và có ý nghĩa
9. **Test Organization**: Organize tests theo scenarios
10. **TypeScript**: Type safety và better IDE support

## 🐛 Troubleshooting

### Tests fail do timeout
Tăng timeout trong `playwright.config.ts`:
```typescript
use: {
  actionTimeout: 15000, // Increase from 10000
}
```

### Elements không tìm thấy
Kiểm tra lại selectors trong `RegistrationPage.ts`

### Browser không mở
Cài đặt lại browsers:
```bash
npx playwright install --force
```

## 📞 Hỗ trợ

Nếu gặp vấn đề, kiểm tra:
1. [Playwright Documentation](https://playwright.dev)
2. [TEST_SPECIFICATION.md](./TEST_SPECIFICATION.md) - Chi tiết test cases
3. Console logs khi chạy tests

## 📈 Mở rộng dự án

Để thêm test cases mới:
1. Thêm test case vào `TEST_SPECIFICATION.md`
2. Implement method mới trong `RegistrationPage.ts` nếu cần
3. Viết test trong `registration.spec.ts`
4. Chạy và verify tests pass

## 📄 License

ISC

---

**Tác giả**: Vu Thi Yen  
**Ngày tạo**: December 2, 2025  
**Playwright Version**: 1.40.0