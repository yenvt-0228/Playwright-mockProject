# Quick Start Guide

## 🚀 Bắt đầu nhanh (5 phút)

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Cài đặt Playwright browsers
```bash
npx playwright install
```

### Bước 3: Chạy tests
```bash
npm test
```

## 📺 Xem tests chạy

Để xem browser trong khi test chạy:
```bash
npm run test:headed
```

Để sử dụng Playwright UI Mode (recommend):
```bash
npm run test:ui
```

## 🎯 Chạy tests cụ thể

### Chạy một test case cụ thể
```bash
npx playwright test -g "TC01"
```

### Chạy tests trong một scenario
```bash
npx playwright test -g "Successful User Registration"
```

### Chạy trên một browser cụ thể
```bash
npx playwright test --project=chromium
```

## 🐛 Debug

### Debug mode
```bash
npm run test:debug
```

### Debug một test cụ thể
```bash
npx playwright test --debug -g "TC01"
```

## 📊 Xem Reports

Sau khi chạy tests:
```bash
npm run report
```

## 📝 Cấu trúc Test Case

Mỗi test case có cấu trúc:
```typescript
test('TC01: Description', async ({ registrationPage }) => {
  // Arrange - Setup test data
  const testData = getValidRegistrationData();
  
  // Act - Perform actions
  await registrationPage.fillRequiredFields(testData);
  await registrationPage.clickRegister();
  
  // Assert - Verify results
  expect(successMessage).toContain('Welcome');
});
```

## 🔧 Tips

1. **Chạy tests song song**: Tests tự động chạy parallel
2. **Screenshots**: Tự động capture khi fail (xem folder `screenshots/`)
3. **Retries**: Tests tự động retry khi fail (config trong playwright.config.ts)
4. **Tracing**: Enable trace để debug chi tiết hơn

## 🆘 Gặp lỗi?

### Lỗi "Cannot find module"
```bash
npm install
```

### Lỗi "Browser not found"
```bash
npx playwright install --force
```

### Tests timeout
Tăng timeout trong `playwright.config.ts`:
```typescript
use: {
  actionTimeout: 15000,
}
```

## 📚 Tài liệu thêm

- [README.md](./README.md) - Tài liệu đầy đủ
- [TEST_SPECIFICATION.md](./TEST_SPECIFICATION.md) - Chi tiết test cases
- [Playwright Docs](https://playwright.dev)
