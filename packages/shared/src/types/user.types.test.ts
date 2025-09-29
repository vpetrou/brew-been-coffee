import { UserRole, LoyaltyLevel, User, Customer } from './user.types';

describe('User Types', () => {
  describe('UserRole', () => {
    it('should have all expected user roles', () => {
      expect(UserRole.CUSTOMER).toBe('customer');
      expect(UserRole.BARISTA).toBe('barista');
      expect(UserRole.ADMIN).toBe('admin');
      expect(UserRole.MANAGER).toBe('manager');
    });

    it('should export enum values as constants', () => {
      const roles = Object.values(UserRole);
      expect(roles).toContain(UserRole.CUSTOMER);
      expect(roles).toContain(UserRole.BARISTA);
      expect(roles).toContain(UserRole.ADMIN);
      expect(roles).toContain(UserRole.MANAGER);
      expect(roles.length).toBe(4);
    });
  });

  describe('LoyaltyLevel', () => {
    it('should have all expected loyalty levels', () => {
      expect(LoyaltyLevel.BRONZE).toBe('bronze');
      expect(LoyaltyLevel.SILVER).toBe('silver');
      expect(LoyaltyLevel.GOLD).toBe('gold');
      expect(LoyaltyLevel.PLATINUM).toBe('platinum');
    });

    it('should be ordered from lowest to highest', () => {
      const levels = Object.values(LoyaltyLevel);
      expect(levels).toEqual([LoyaltyLevel.BRONZE, LoyaltyLevel.SILVER, LoyaltyLevel.GOLD, LoyaltyLevel.PLATINUM]);
    });
  });

  describe('User interface', () => {
    it('should accept valid user object', () => {
      const user: User = {
        id: 'user-123',
        email: 'test@brewbean.com',
        firstName: 'Test',
        lastName: 'User',
        role: UserRole.CUSTOMER,
        isActive: true,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
      };

      expect(user.id).toBe('user-123');
      expect(user.email).toBe('test@brewbean.com');
      expect(user.firstName).toBe('Test');
      expect(user.lastName).toBe('User');
      expect(user.role).toBe(UserRole.CUSTOMER);
      expect(user.isActive).toBe(true);
      expect(user.createdAt).toBeInstanceOf(Date);
      expect(user.updatedAt).toBeInstanceOf(Date);
    });

    it('should support optional fields', () => {
      const minimalUser: User = {
        id: 'user-456',
        email: 'minimal@brewbean.com',
        firstName: 'Minimal',
        lastName: 'User',
        role: UserRole.CUSTOMER,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(minimalUser.phone).toBeUndefined();
    });

    it('should support customer with loyalty program', () => {
      const customer: Customer = {
        id: 'customer-789',
        email: 'customer@brewbean.com',
        firstName: 'Loyal',
        lastName: 'Customer',
        role: UserRole.CUSTOMER,
        isActive: true,
        loyaltyLevel: LoyaltyLevel.SILVER,
        loyaltyPoints: 250,
        dietaryRestrictions: ['dairy-free'],
        notificationPreferences: {
          email: true,
          sms: false,
          push: true,
          orderUpdates: true,
          promotions: false,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(customer.loyaltyLevel).toBe(LoyaltyLevel.SILVER);
      expect(customer.loyaltyPoints).toBe(250);
      expect(customer.notificationPreferences.email).toBe(true);
      expect(customer.notificationPreferences.sms).toBe(false);
      expect(customer.dietaryRestrictions).toContain('dairy-free');
    });
  });
});