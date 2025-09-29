# Database Schema

Transforming the conceptual data models into concrete MongoDB document schemas with indexes, constraints, and relationships optimized for the dual-queue coffee ordering system.

## MongoDB Collection Schemas

### Users Collection

```javascript
// Collection: users
{
  _id: ObjectId("..."),
  id: "user_123e4567-e89b-12d3-a456-426614174000", // UUID string
  email: "sarah.chen@email.com",
  firstName: "Sarah",
  lastName: "Chen",
  phone: "+1-555-0123",
  role: "customer", // enum: customer, barista, manager, admin
  loyaltyLevel: "loyal", // enum: new, regular, loyal, vip
  preferredLocationId: "loc_downtown",
  passwordHash: "$2b$12$...", // bcrypt hash
  isActive: true,
  createdAt: ISODate("2025-09-27T10:00:00.000Z"),
  lastLoginAt: ISODate("2025-09-27T15:30:00.000Z"),

  // Authentication related
  azureB2CId: "azure_user_id_123",
  emailVerified: true,
  phoneVerified: true,

  // Loyalty program data
  loyaltyPoints: 150,
  totalOrders: 47,
  totalSpent: 23500, // in cents

  // Preferences
  preferences: {
    notifications: {
      push: true,
      sms: true,
      email: false
    },
    defaultCustomizations: {
      milkType: "oat",
      coffeeStrength: "medium"
    }
  }
}

// Indexes for Users Collection
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "id": 1 }, { unique: true })
db.users.createIndex({ "azureB2CId": 1 }, { unique: true, sparse: true })
db.users.createIndex({ "role": 1, "isActive": 1 })
db.users.createIndex({ "preferredLocationId": 1 })
db.users.createIndex({ "loyaltyLevel": 1 })
```

### Orders Collection

```javascript
// Collection: orders
{
  _id: ObjectId("..."),
  id: "order_123e4567-e89b-12d3-a456-426614174000", // UUID string
  userId: "user_123e4567-e89b-12d3-a456-426614174000",
  locationId: "loc_downtown",
  queueType: "online", // enum: online, walkin
  status: "in_progress", // enum: pending, confirmed, in_progress, ready, completed, cancelled

  // Order items with customizations
  items: [
    {
      id: "item_1",
      productId: "prod_cappuccino",
      productName: "Cappuccino", // denormalized for performance
      quantity: 2,
      unitPrice: 450, // in cents
      customizations: [
        {
          customizationId: "milk_type",
          customizationName: "Milk Type",
          selectedOptions: [
            {
              optionId: "oat_milk",
              optionName: "Oat Milk",
              priceModifier: 50
            }
          ]
        }
      ],
      totalPrice: 1000 // (450 + 50) * 2
    }
  ],

  // Pricing
  subtotal: 1000,
  tax: 80,
  tip: 150,
  totalAmount: 1230,

  // Timing
  estimatedReadyTime: ISODate("2025-09-27T15:45:00.000Z"),
  actualReadyTime: ISODate("2025-09-27T15:43:00.000Z"),
  createdAt: ISODate("2025-09-27T15:30:00.000Z"),
  updatedAt: ISODate("2025-09-27T15:43:00.000Z"),

  // Payment
  paymentStatus: "captured", // enum: pending, authorized, captured, failed, refunded
  paymentIntentId: "pi_stripe_payment_intent_id",

  // Customer info
  pickupName: "Sarah C",
  specialInstructions: "Extra hot please",

  // Staff workflow
  assignedBarista: "user_barista_123",
  preparationNotes: "Customer is regular, knows to wait at pickup counter",

  // Queue management
  queuePosition: 3,
  estimatedWaitTime: 15, // minutes

  // Analytics
  orderSource: "mobile_app", // mobile_app, web_app, staff_interface
  fulfillmentTime: 13, // actual minutes from creation to ready
}

// Indexes for Orders Collection
db.orders.createIndex({ "id": 1 }, { unique: true })
db.orders.createIndex({ "locationId": 1, "status": 1, "queueType": 1 })
db.orders.createIndex({ "userId": 1, "createdAt": -1 })
db.orders.createIndex({ "status": 1, "estimatedReadyTime": 1 })
db.orders.createIndex({ "createdAt": -1 }) // for analytics queries
db.orders.createIndex({ "locationId": 1, "createdAt": -1 }) // location-specific queries
db.orders.createIndex({ "assignedBarista": 1, "status": 1 }, { sparse: true })

// TTL index to auto-delete old completed orders (after 90 days)
db.orders.createIndex({ "updatedAt": 1 }, {
  expireAfterSeconds: 7776000, // 90 days
  partialFilterExpression: { "status": { $in: ["completed", "cancelled"] } }
})
```

### Products Collection

```javascript
// Collection: products
{
  _id: ObjectId("..."),
  id: "prod_cappuccino",
  name: "Cappuccino",
  description: "Rich espresso with steamed milk and foam",
  category: "coffee", // enum: coffee, tea, food, merchandise
  basePrice: 450, // in cents

  // Availability
  isGloballyAvailable: true,
  preparationTime: 3, // minutes

  // Dietary info
  allergens: ["milk"],
  dietaryTags: ["vegetarian"],

  // Media
  imageUrl: "https://cdn.brewbean.com/products/cappuccino.jpg",
  thumbnailUrl: "https://cdn.brewbean.com/products/cappuccino_thumb.jpg",

  // Customizations available
  customizations: [
    {
      id: "milk_type",
      name: "Milk Type",
      required: false,
      maxSelections: 1,
      options: [
        {
          id: "whole_milk",
          name: "Whole Milk",
          priceModifier: 0,
          isDefault: true
        },
        {
          id: "oat_milk",
          name: "Oat Milk",
          priceModifier: 50,
          allergens: []
        },
        {
          id: "almond_milk",
          name: "Almond Milk",
          priceModifier: 50,
          allergens: ["nuts"]
        }
      ]
    },
    {
      id: "size",
      name: "Size",
      required: true,
      maxSelections: 1,
      options: [
        {
          id: "small",
          name: "Small (8oz)",
          priceModifier: -50,
          preparationTimeModifier: 0
        },
        {
          id: "medium",
          name: "Medium (12oz)",
          priceModifier: 0,
          isDefault: true,
          preparationTimeModifier: 0
        },
        {
          id: "large",
          name: "Large (16oz)",
          priceModifier: 75,
          preparationTimeModifier: 1
        }
      ]
    }
  ],

  // Location-specific overrides
  locationOverrides: [
    {
      locationId: "loc_downtown",
      isAvailable: true,
      priceModifier: 0,
      customizations: [] // can override global customizations
    },
    {
      locationId: "loc_university",
      isAvailable: true,
      priceModifier: -25, // student discount location
      customizations: []
    }
  ],

  // Metadata
  createdAt: ISODate("2025-09-27T10:00:00.000Z"),
  updatedAt: ISODate("2025-09-27T10:00:00.000Z"),
  version: 1
}

// Indexes for Products Collection
db.products.createIndex({ "id": 1 }, { unique: true })
db.products.createIndex({ "category": 1, "isGloballyAvailable": 1 })
db.products.createIndex({ "locationOverrides.locationId": 1 })
db.products.createIndex({ "name": "text", "description": "text" }) // text search
```

### Locations Collection

```javascript
// Collection: locations
{
  _id: ObjectId("..."),
  id: "loc_downtown",
  name: "Brew & Bean Downtown",

  // Address information
  address: {
    street: "123 Main Street",
    city: "Seattle",
    state: "WA",
    zipCode: "98101",
    coordinates: {
      type: "Point",
      coordinates: [-122.3328, 47.6061] // [longitude, latitude]
    }
  },

  // Operating schedule
  operatingHours: [
    {
      dayOfWeek: 1, // Monday = 1, Sunday = 0
      openTime: "06:00",
      closeTime: "20:00",
      isOpen: true
    },
    {
      dayOfWeek: 0, // Sunday
      openTime: "07:00",
      closeTime: "18:00",
      isOpen: true
    }
  ],

  // Operational status
  isActive: true,
  temporaryClosures: [
    {
      startDate: ISODate("2025-12-25T00:00:00.000Z"),
      endDate: ISODate("2025-12-25T23:59:59.000Z"),
      reason: "Christmas Day"
    }
  ],

  // Real-time queue status
  currentQueueStatus: {
    online: {
      length: 5,
      estimatedWaitTime: 12,
      averageServiceTime: 2.5
    },
    walkin: {
      length: 3,
      estimatedWaitTime: 8,
      averageServiceTime: 2.8
    },
    lastUpdated: ISODate("2025-09-27T15:30:00.000Z")
  },

  // Staff management
  managerUserId: "user_manager_123",
  staffIds: ["user_barista_1", "user_barista_2"],

  // Location-specific settings
  settings: {
    maxOnlineOrdersPerHour: 60,
    maxWalkinOrdersPerHour: 40,
    orderBufferMinutes: 15,
    enableMobileOrdering: true,
    acceptsWalkins: true,
    paymentMethods: ["card", "cash", "apple_pay", "google_pay"]
  },

  // Analytics cache
  dailyMetrics: {
    date: ISODate("2025-09-27T00:00:00.000Z"),
    totalOrders: 127,
    onlineOrders: 89,
    walkinOrders: 38,
    averageWaitTime: 6.2,
    customerSatisfaction: 4.3
  },

  // Metadata
  createdAt: ISODate("2025-01-01T10:00:00.000Z"),
  updatedAt: ISODate("2025-09-27T15:30:00.000Z")
}

// Indexes for Locations Collection
db.locations.createIndex({ "id": 1 }, { unique: true })
db.locations.createIndex({ "isActive": 1 })
db.locations.createIndex({ "address.coordinates": "2dsphere" }) // geospatial queries
db.locations.createIndex({ "managerUserId": 1 })
db.locations.createIndex({ "staffIds": 1 })
```
