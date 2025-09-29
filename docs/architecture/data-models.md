# Data Models

Based on the PRD requirements and dual-queue service system, I'm defining the core business entities that will be shared between frontend and backend.

## User

**Purpose:** Represents both customers and staff members with role-based access control for the dual-queue system

**Key Attributes:**
- id: string - Unique identifier (UUID)
- email: string - Primary login credential
- firstName: string - User's first name
- lastName: string - User's last name
- phone: string - Contact number for order notifications
- role: UserRole - Enum: 'customer', 'barista', 'manager', 'admin'
- loyaltyLevel: LoyaltyLevel - Enum: 'new', 'regular', 'loyal', 'vip'
- preferredLocation: string - Default location ID for orders
- createdAt: Date - Account creation timestamp
- lastLoginAt: Date - Last authentication timestamp

### TypeScript Interface

```typescript
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: UserRole;
  loyaltyLevel: LoyaltyLevel;
  preferredLocation: string;
  createdAt: Date;
  lastLoginAt: Date;
  isActive: boolean;
}

export enum UserRole {
  CUSTOMER = 'customer',
  BARISTA = 'barista',
  MANAGER = 'manager',
  ADMIN = 'admin'
}

export enum LoyaltyLevel {
  NEW = 'new',
  REGULAR = 'regular',
  LOYAL = 'loyal',
  VIP = 'vip'
}
```

### Relationships
- One-to-many with Order (user can have multiple orders)
- One-to-many with RecurringOrder (user can have multiple recurring orders)
- Many-to-one with Location (user has preferred location)

## Order

**Purpose:** Core entity representing individual coffee orders in the dual-queue system with real-time tracking

**Key Attributes:**
- id: string - Unique order identifier
- userId: string - Reference to ordering user
- locationId: string - Brew & Bean location for this order
- queueType: QueueType - Enum: 'online', 'walkin' for dual-queue routing
- status: OrderStatus - Current order state for tracking
- items: OrderItem[] - Array of ordered products with customizations
- totalAmount: number - Final order total in cents
- estimatedReadyTime: Date - When order will be ready for pickup
- actualReadyTime: Date - Actual completion time for analytics
- paymentStatus: PaymentStatus - Payment processing state
- specialInstructions: string - Customer notes for baristas
- createdAt: Date - Order placement timestamp
- pickupName: string - Name for order identification

### TypeScript Interface

```typescript
export interface Order {
  id: string;
  userId: string;
  locationId: string;
  queueType: QueueType;
  status: OrderStatus;
  items: OrderItem[];
  totalAmount: number;
  estimatedReadyTime: Date;
  actualReadyTime?: Date;
  paymentStatus: PaymentStatus;
  specialInstructions?: string;
  createdAt: Date;
  pickupName: string;
}

export enum QueueType {
  ONLINE = 'online',
  WALKIN = 'walkin'
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  IN_PROGRESS = 'in_progress',
  READY = 'ready',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum PaymentStatus {
  PENDING = 'pending',
  AUTHORIZED = 'authorized',
  CAPTURED = 'captured',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}
```

### Relationships
- Many-to-one with User (order belongs to one user)
- Many-to-one with Location (order belongs to one location)
- One-to-many with OrderItem (order contains multiple items)

## Product

**Purpose:** Coffee and food items available for ordering with location-specific availability and pricing

**Key Attributes:**
- id: string - Unique product identifier
- name: string - Display name (e.g., "Cappuccino", "Blueberry Muffin")
- description: string - Product description for customers
- category: ProductCategory - Enum: 'coffee', 'tea', 'food', 'merchandise'
- basePrice: number - Base price in cents before customizations
- isAvailable: boolean - Global availability flag
- preparationTime: number - Estimated prep time in minutes
- allergens: string[] - List of allergens for dietary restrictions
- customizations: Customization[] - Available modifications
- locationAvailability: LocationAvailability[] - Per-location availability and pricing

### TypeScript Interface

```typescript
export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  basePrice: number;
  isAvailable: boolean;
  preparationTime: number;
  allergens: string[];
  customizations: Customization[];
  locationAvailability: LocationAvailability[];
  imageUrl?: string;
}

export enum ProductCategory {
  COFFEE = 'coffee',
  TEA = 'tea',
  FOOD = 'food',
  MERCHANDISE = 'merchandise'
}

export interface Customization {
  id: string;
  name: string;
  options: CustomizationOption[];
  required: boolean;
  maxSelections: number;
}

export interface CustomizationOption {
  id: string;
  name: string;
  priceModifier: number;
}
```

### Relationships
- One-to-many with OrderItem (product can be in multiple orders)
- One-to-many with LocationAvailability (product availability per location)

## Location

**Purpose:** Individual Brew & Bean coffee shop locations with operational status and queue management

**Key Attributes:**
- id: string - Unique location identifier
- name: string - Location display name
- address: Address - Complete address information
- operatingHours: OperatingHours[] - Daily operating schedule
- isActive: boolean - Whether location accepts orders
- currentQueueLength: QueueLength - Real-time queue status for both queue types
- managerUserId: string - Reference to location manager
- settings: LocationSettings - Location-specific configuration

### TypeScript Interface

```typescript
export interface Location {
  id: string;
  name: string;
  address: Address;
  operatingHours: OperatingHours[];
  isActive: boolean;
  currentQueueLength: QueueLength;
  managerUserId: string;
  settings: LocationSettings;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface QueueLength {
  online: number;
  walkin: number;
  estimatedWaitTime: number;
}
```

### Relationships
- One-to-many with Order (location has multiple orders)
- One-to-many with User (location has preferred customers)
- Many-to-one with User (location has one manager)
