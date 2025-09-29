export enum UserRole {
  CUSTOMER = 'customer',
  BARISTA = 'barista',
  MANAGER = 'manager',
  ADMIN = 'admin'
}

export enum LoyaltyLevel {
  BRONZE = 'bronze',
  SILVER = 'silver',
  GOLD = 'gold',
  PLATINUM = 'platinum'
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer extends User {
  role: UserRole.CUSTOMER;
  loyaltyLevel: LoyaltyLevel;
  loyaltyPoints: number;
  preferredLocationId?: string;
  dietaryRestrictions: string[];
  notificationPreferences: NotificationPreferences;
}

export interface StaffMember extends User {
  role: UserRole.BARISTA | UserRole.MANAGER | UserRole.ADMIN;
  employeeId: string;
  locationIds: string[];
  skills: string[];
  hourlyWage?: number;
}

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  orderUpdates: boolean;
  promotions: boolean;
}