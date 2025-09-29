// Global Jest setup for Brew Bean Coffee monorepo

// Mock console.error to fail tests on console errors (except for expected ones)
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    // Allow specific expected console.error messages
    const errorMsg = args[0]?.toString() || '';

    // Skip known framework warnings
    if (
      errorMsg.includes('Warning: ReactDOM.render is deprecated') ||
      errorMsg.includes('Warning: componentWillReceiveProps has been renamed')
    ) {
      return originalError(...args);
    }

    // Fail test on unexpected console.error
    originalError(...args);
    throw new Error(`Unexpected console.error: ${errorMsg}`);
  };
});

afterAll(() => {
  console.error = originalError;
});

// Global test utilities
global.testUtils = {
  // Helper for creating mock functions with type safety
  createMockFn: (implementation) => jest.fn(implementation),

  // Helper for waiting for async operations
  waitFor: (fn, timeout = 5000) => {
    return new Promise((resolve, reject) => {
      const startTime = Date.now();
      const check = () => {
        try {
          const result = fn();
          if (result) {
            resolve(result);
          } else if (Date.now() - startTime >= timeout) {
            reject(new Error(`waitFor timeout after ${timeout}ms`));
          } else {
            setTimeout(check, 50);
          }
        } catch (error) {
          if (Date.now() - startTime >= timeout) {
            reject(error);
          } else {
            setTimeout(check, 50);
          }
        }
      };
      check();
    });
  },

  // Helper for creating test data
  createTestUser: (overrides = {}) => ({
    id: 'test-user-1',
    email: 'test@brewbean.com',
    name: 'Test User',
    role: 'customer',
    loyaltyLevel: 'bronze',
    createdAt: new Date('2024-01-01'),
    ...overrides,
  }),

  createTestOrder: (overrides = {}) => ({
    id: 'test-order-1',
    userId: 'test-user-1',
    status: 'pending',
    items: [
      {
        id: 'test-item-1',
        productId: 'espresso',
        name: 'Espresso',
        quantity: 1,
        price: 3.50,
        customizations: [],
      },
    ],
    total: 3.50,
    queueType: 'quick',
    locationId: 'downtown',
    createdAt: new Date('2024-01-01'),
    estimatedCompletionTime: new Date('2024-01-01T10:05:00'),
    ...overrides,
  }),

  createTestProduct: (overrides = {}) => ({
    id: 'test-product-1',
    name: 'Test Product',
    description: 'A test product',
    price: 5.00,
    category: 'drinks',
    available: true,
    customizations: [],
    ...overrides,
  }),
};

// Mock common modules that might not be available in test environment
jest.mock('fs', () => ({
  readFileSync: jest.fn(),
  writeFileSync: jest.fn(),
  existsSync: jest.fn(() => true),
  promises: {
    readFile: jest.fn(),
    writeFile: jest.fn(),
  },
}));

// Setup DOM testing utilities if jsdom is available
if (typeof window !== 'undefined') {
  // Mock IntersectionObserver
  global.IntersectionObserver = class IntersectionObserver {
    constructor() {}
    disconnect() {}
    observe() {}
    unobserve() {}
  };

  // Mock ResizeObserver
  global.ResizeObserver = class ResizeObserver {
    constructor() {}
    disconnect() {}
    observe() {}
    unobserve() {}
  };

  // Mock matchMedia
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
}

// Set timezone for consistent date testing
process.env.TZ = 'UTC';