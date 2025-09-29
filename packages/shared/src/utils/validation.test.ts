import {
  isValidEmail,
  isValidPhoneNumber,
  isValidOrderTotal,
  sanitizeInput,
  validatePassword,
} from './validation';

describe('Validation Utils', () => {
  describe('isValidEmail', () => {
    it('should validate correct email formats', () => {
      expect(isValidEmail('test@brewbean.com')).toBe(true);
      expect(isValidEmail('user.name@example.org')).toBe(true);
      expect(isValidEmail('customer+orders@brewbean.coffee')).toBe(true);
    });

    it('should reject invalid email formats', () => {
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('missing-at-sign.com')).toBe(false);
      expect(isValidEmail('@missing-username.com')).toBe(false);
      expect(isValidEmail('missing-domain@.com')).toBe(false);
      expect(isValidEmail('')).toBe(false);
      expect(isValidEmail('   ')).toBe(false);
    });
  });

  describe('isValidPhoneNumber', () => {
    it('should validate correct phone number formats', () => {
      expect(isValidPhoneNumber('+1234567890')).toBe(true);
      expect(isValidPhoneNumber('(555) 123-4567')).toBe(true);
      expect(isValidPhoneNumber('555-123-4567')).toBe(true);
      expect(isValidPhoneNumber('5551234567')).toBe(true);
    });

    it('should reject invalid phone number formats', () => {
      expect(isValidPhoneNumber('123')).toBe(false);
      expect(isValidPhoneNumber('abc-def-ghij')).toBe(false);
      expect(isValidPhoneNumber('')).toBe(false);
      expect(isValidPhoneNumber('   ')).toBe(false);
    });
  });

  describe('isValidOrderTotal', () => {
    it('should validate reasonable order totals', () => {
      expect(isValidOrderTotal(5.99)).toBe(true);
      expect(isValidOrderTotal(0.50)).toBe(true);
      expect(isValidOrderTotal(25.00)).toBe(true);
      expect(isValidOrderTotal(100.99)).toBe(true);
    });

    it('should reject invalid order totals', () => {
      expect(isValidOrderTotal(0)).toBe(false);
      expect(isValidOrderTotal(-5.99)).toBe(false);
      expect(isValidOrderTotal(1000.00)).toBe(false);
      expect(isValidOrderTotal(0.01)).toBe(false); // Below minimum
    });
  });

  describe('sanitizeInput', () => {
    it('should remove potentially harmful characters', () => {
      expect(sanitizeInput('<script>alert("xss")</script>')).toBe('alert(xss)');
      expect(sanitizeInput('Normal text')).toBe('Normal text');
      expect(sanitizeInput('Text with "quotes" and \'apostrophes\'')).toBe('Text with quotes and apostrophes');
    });

    it('should trim whitespace', () => {
      expect(sanitizeInput('  spaced text  ')).toBe('spaced text');
      expect(sanitizeInput('\t\n  mixed whitespace  \r\n')).toBe('mixed whitespace');
    });

    it('should handle empty or null inputs', () => {
      expect(sanitizeInput('')).toBe('');
      expect(sanitizeInput('   ')).toBe('');
    });
  });

  describe('validatePassword', () => {
    it('should validate strong passwords', () => {
      expect(validatePassword('StrongPass123!')).toBe(true);
      expect(validatePassword('MySecure@Pass2024')).toBe(true);
      expect(validatePassword('Complex#Password9')).toBe(true);
    });

    it('should reject weak passwords', () => {
      expect(validatePassword('weak')).toBe(false); // Too short
      expect(validatePassword('alllowercase123')).toBe(false); // No uppercase
      expect(validatePassword('ALLUPPERCASE123')).toBe(false); // No lowercase
      expect(validatePassword('NoNumbers!')).toBe(false); // No numbers
      expect(validatePassword('NoSpecialChars123')).toBe(false); // No special chars
      expect(validatePassword('')).toBe(false); // Empty
    });

    it('should require minimum length', () => {
      expect(validatePassword('Aa1!')).toBe(false); // 4 chars
      expect(validatePassword('Aa1!x')).toBe(false); // 5 chars
      expect(validatePassword('Aa1!xx')).toBe(false); // 6 chars
      expect(validatePassword('Aa1!xxx')).toBe(false); // 7 chars
      expect(validatePassword('Aa1!xxxx')).toBe(true); // 8 chars
    });
  });
});