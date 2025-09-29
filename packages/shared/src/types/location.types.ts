export interface Location {
  id: string;
  name: string;
  address: Address;
  phone: string;
  email: string;
  operatingHours: OperatingHours;
  timezone: string;
  isActive: boolean;
  queueCapacity: number;
  averageWaitTime: number; // minutes
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface OperatingHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  isOpen: boolean;
  openTime?: string; // HH:MM format
  closeTime?: string; // HH:MM format
  breakStart?: string; // HH:MM format
  breakEnd?: string; // HH:MM format
}

export enum QueueStatus {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  FULL = 'full'
}