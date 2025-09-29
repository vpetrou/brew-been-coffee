# Testing Guide - Brew Bean Coffee

This document outlines the testing strategy and conventions for the Brew Bean Coffee monorepo.

## 🧪 Testing Architecture

### Testing Frameworks by Workspace

| Workspace | Framework | Environment | Purpose |
|-----------|-----------|-------------|---------|
| `packages/shared` | Jest + ts-jest | Node.js | Unit tests for shared utilities and types |
| `packages/ui` | Jest + ts-jest | jsdom | Component testing for shared UI components |
| `packages/config` | Jest + ts-jest | Node.js | Configuration validation and utilities |
| `apps/web` | Karma + Jasmine | Browser | Angular component and service testing |
| `apps/mobile` | Karma + Jasmine | Browser | Ionic component and service testing |
| `apps/api` | JUnit 5 + Mockito | JVM | Spring Boot integration and unit tests |

## 🚀 Quick Start

### Run All Tests

```bash
# Run all tests across the monorepo
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch

# Run only shared package tests
npm run test:packages
```

### Run Tests by Workspace

```bash
# Frontend applications
npm test --workspace=apps/web
npm test --workspace=apps/mobile

# Backend API
npm test --workspace=apps/api

# Shared packages
npm test --workspace=packages/shared
npm test --workspace=packages/ui
npm test --workspace=packages/config
```

## 📋 Testing Standards

### Jest Configuration (Shared Packages)

The root `jest.config.js` provides:

- **TypeScript support** via ts-jest
- **Multi-project setup** for different packages
- **Coverage reporting** with thresholds (70% minimum)
- **Module path mapping** for workspace imports
- **Global test utilities** via setup file

### Test File Conventions

- **Unit tests**: `*.test.ts` or `*.spec.ts`
- **Integration tests**: `*.integration.test.ts`
- **E2E tests**: Located in `tests/e2e/`
- **Test data**: Use global test utilities in `jest.setup.js`

### Naming Conventions

```typescript
// Good test names
describe('UserValidation', () => {
  describe('isValidEmail', () => {
    it('should validate correct email formats', () => {
      // Test implementation
    });

    it('should reject invalid email formats', () => {
      // Test implementation
    });
  });
});

// Use descriptive test names that explain the behavior
it('should return 400 when email is missing from registration request', () => {
  // Test implementation
});
```

## 🔧 Global Test Utilities

### Available Test Helpers

The `jest.setup.js` file provides global utilities:

```typescript
// Mock function creation with type safety
const mockFn = global.testUtils.createMockFn<(id: string) => User>();

// Wait for async operations
await global.testUtils.waitFor(() => component.isLoaded);

// Test data factories
const user = global.testUtils.createTestUser({ role: 'admin' });
const order = global.testUtils.createTestOrder({ status: 'completed' });
const product = global.testUtils.createTestProduct({ price: 5.99 });
```

### Mock Patterns

```typescript
// Mock external dependencies
jest.mock('@external/service', () => ({
  ExternalService: jest.fn().mockImplementation(() => ({
    fetchData: jest.fn().mockResolvedValue(mockData),
  })),
}));

// Mock internal modules
jest.mock('../services/api', () => ({
  apiService: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));
```

## 📊 Coverage Requirements

### Global Coverage Thresholds

- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

### Coverage Reports

```bash
# Generate coverage report
npm run test:coverage

# View HTML report
open coverage/lcov-report/index.html

# Coverage files
coverage/
├── lcov-report/     # HTML coverage report
├── lcov.info        # LCOV format for CI/CD
├── clover.xml       # Clover format
└── coverage-final.json
```

## 🏗️ Testing Patterns

### Unit Testing

```typescript
// Example: Testing a utility function
import { isValidEmail } from '../utils/validation';

describe('isValidEmail', () => {
  it.each([
    ['valid@email.com', true],
    ['invalid-email', false],
    ['', false],
  ])('should return %s for email "%s"', (email, expected) => {
    expect(isValidEmail(email)).toBe(expected);
  });
});
```

### Component Testing (Angular/Ionic)

```typescript
// Example: Angular component testing
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderListComponent } from './order-list.component';

describe('OrderListComponent', () => {
  let component: OrderListComponent;
  let fixture: ComponentFixture<OrderListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrderListComponent],
      imports: [IonicModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderListComponent);
    component = fixture.componentInstance;
  });

  it('should display orders when loaded', () => {
    component.orders = [mockOrder];
    fixture.detectChanges();

    const orderElements = fixture.debugElement.queryAll(By.css('.order-item'));
    expect(orderElements).toHaveLength(1);
  });
});
```

### Service Testing

```typescript
// Example: Service testing with HTTP mocking
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { OrderService } from './order.service';

describe('OrderService', () => {
  let service: OrderService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [OrderService],
    });

    service = TestBed.inject(OrderService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch orders from API', () => {
    const mockOrders = [mockOrder];

    service.getOrders().subscribe(orders => {
      expect(orders).toEqual(mockOrders);
    });

    const req = httpMock.expectOne('/api/orders');
    expect(req.request.method).toBe('GET');
    req.flush(mockOrders);
  });
});
```

## 🔍 Debugging Tests

### Running Specific Tests

```bash
# Run tests matching a pattern
npx jest --testNamePattern="validation"

# Run tests in a specific file
npx jest validation.test.ts

# Run tests with debugging output
npx jest --verbose --no-coverage

# Debug with Node.js debugger
node --inspect-brk node_modules/.bin/jest --runInBand
```

### Common Issues and Solutions

#### "Module not found" errors

```typescript
// Solution: Check moduleNameMapping in jest.config.js
moduleNameMapping: {
  '^@brew-bean/shared$': '<rootDir>/packages/shared/src',
}
```

#### "Timer" or "fake timer" issues

```typescript
// Solution: Use Jest's timer mocking
beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});
```

#### "Memory leak" warnings

```typescript
// Solution: Properly clean up in afterEach
afterEach(() => {
  jest.clearAllMocks();
  jest.restoreAllMocks();
});
```

## 🚀 CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:coverage
      - uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info
```

### Pre-commit Hooks

The repository includes pre-commit hooks that:

- Run `lint-staged` for code formatting
- Execute tests on changed files
- Validate commit message format

## 📚 Best Practices

### 1. Test Structure

- **Arrange**: Set up test data and mocks
- **Act**: Execute the code under test
- **Assert**: Verify the expected behavior

### 2. Test Independence

- Each test should be independent
- Use `beforeEach` for setup, `afterEach` for cleanup
- Avoid shared state between tests

### 3. Descriptive Test Names

- Use "should" statements for clarity
- Include the scenario and expected outcome
- Group related tests with `describe` blocks

### 4. Mock External Dependencies

- Mock HTTP calls, file system operations
- Mock complex external services
- Use dependency injection for testability

### 5. Test Edge Cases

- Test error conditions and edge cases
- Validate input validation logic
- Test boundary conditions

## 📖 Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Angular Testing Guide](https://angular.io/guide/testing)
- [Ionic Testing](https://ionicframework.com/docs/angular/testing)
- [Spring Boot Testing](https://spring.io/guides/gs/testing-web/)

---

For questions about testing practices or to contribute improvements to this guide, please contact the development team.