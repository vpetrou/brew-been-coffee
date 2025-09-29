/**
 * Validation utilities for Brew Bean Coffee application
 */

/**
 * Validates email address format
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') {
    return false;
  }

  const trimmedEmail = email.trim();
  if (trimmedEmail.length === 0) {
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(trimmedEmail);
}

/**
 * Validates phone number format (supports various common formats)
 */
export function isValidPhoneNumber(phone: string): boolean {
  if (!phone || typeof phone !== 'string') {
    return false;
  }

  const trimmedPhone = phone.trim();
  if (trimmedPhone.length === 0) {
    return false;
  }

  // Remove common separators and check if we have 10-15 digits
  const digitsOnly = trimmedPhone.replace(/[\s\-\(\)\+\.]/g, '');
  const phoneRegex = /^\d{10,15}$/;
  return phoneRegex.test(digitsOnly);
}

/**
 * Validates order total amount
 */
export function isValidOrderTotal(total: number): boolean {
  if (typeof total !== 'number' || isNaN(total)) {
    return false;
  }

  // Must be between $0.50 and $500.00
  return total >= 0.50 && total <= 500.00;
}

/**
 * Sanitizes user input by removing potentially harmful characters
 */
export function sanitizeInput(input: string): string {
  if (!input || typeof input !== 'string') {
    return '';
  }

  return input
    .trim()
    // Remove HTML tags
    .replace(/<[^>]*>/g, '')
    // Remove quotes to prevent injection
    .replace(/["']/g, '')
    // Normalize whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Validates password strength
 * Requirements: 8+ chars, uppercase, lowercase, number, special character
 */
export function validatePassword(password: string): boolean {
  if (!password || typeof password !== 'string') {
    return false;
  }

  // Minimum length check
  if (password.length < 8) {
    return false;
  }

  // Check for required character types
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
}

/**
 * Validates coffee shop operating hours
 */
export function isValidOperatingHours(hours: { open: string; close: string }): boolean {
  if (!hours || !hours.open || !hours.close) {
    return false;
  }

  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(hours.open) && timeRegex.test(hours.close);
}

/**
 * Validates product price
 */
export function isValidProductPrice(price: number): boolean {
  if (typeof price !== 'number' || isNaN(price)) {
    return false;
  }

  // Coffee shop products should be between $0.25 and $50.00
  return price >= 0.25 && price <= 50.00;
}

/**
 * Validates loyalty points
 */
export function isValidLoyaltyPoints(points: number): boolean {
  if (typeof points !== 'number' || isNaN(points)) {
    return false;
  }

  return points >= 0 && points <= 10000; // Max 10,000 points
}