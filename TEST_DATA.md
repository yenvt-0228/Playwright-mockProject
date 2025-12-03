# Test Data Examples

## Valid Registration Data

```javascript
{
  firstName: "John",
  lastName: "Doe",
  address: "123 Main Street",
  city: "New York",
  state: "NY",
  zipCode: "10001",
  phone: "555-1234",
  ssn: "123-45-6789",
  username: "johndoe_timestamp",
  password: "Password123"
}
```

## Invalid Test Data

### Empty Fields
```javascript
{
  firstName: "",
  lastName: "",
  // ... all empty
}
```

### Password Mismatch
```javascript
{
  password: "Password123",
  confirmPassword: "DifferentPassword456"
}
```

## Test Data Generation

Use helper functions to generate unique data:
```typescript
const uniqueUsername = `user_${Date.now()}`;
```

This ensures no conflicts between test runs.
