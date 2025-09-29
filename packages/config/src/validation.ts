export const ValidationRules = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  },
  phone: {
    pattern: /^\+?[\d\s\-\(\)]{10,}$/,
    message: 'Please enter a valid phone number'
  },
  password: {
    minLength: 8,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    message: 'Password must be at least 8 characters with uppercase, lowercase, number, and special character'
  },
  name: {
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z\s'-]+$/,
    message: 'Name must be 2-50 characters using only letters, spaces, hyphens, and apostrophes'
  },
  zipCode: {
    pattern: /^\d{5}(-\d{4})?$/,
    message: 'Please enter a valid ZIP code'
  }
};

export const BusinessRules = {
  order: {
    maxItemsPerOrder: 20,
    maxCustomizationsPerItem: 10,
    minOrderAmount: 100, // cents
    maxOrderAmount: 50000, // cents ($500)
  },
  loyalty: {
    pointsPerDollar: 1,
    pointsForRedemption: 100,
    redemptionValue: 500, // cents ($5)
  },
  queue: {
    maxWaitTime: 45, // minutes
    estimatedPrepTimeBuffer: 5, // minutes
  }
};