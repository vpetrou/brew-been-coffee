# Brew & Bean Coffee Co. Fullstack Architecture Document

## Introduction

This document outlines the complete fullstack architecture for **Brew & Bean Coffee Co.**, including backend systems, frontend implementation, and their integration. It serves as the single source of truth for AI-driven development, ensuring consistency across the entire technology stack.

This unified approach combines what would traditionally be separate backend and frontend architecture documents, streamlining the development process for modern fullstack applications where these concerns are increasingly intertwined.

The architecture addresses the critical business challenge: implementing a dual-queue service system to reduce customer wait times from 8 minutes to under 3 minutes while serving both loyal customers and walk-ins efficiently across 5 locations.

### Starter Template Assessment

Based on the brainstorming session results, the technical recommendations include:
- **Azure ecosystem** with cloud-based architecture
- **NoSQL database design (MongoDB)** for flexibility
- **API-first development (Spring Boot)** for backend
- **Multi-platform frontend (Angular web, Ionic mobile)**
- **Containerized deployment (Docker)** for scalability

**Template Status:** N/A - Greenfield project with specific technology constraints from brainstorming analysis

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|---------|
| 2025-09-27 | 1.0 | Initial fullstack architecture creation | Architect Winston |

## High Level Architecture

### Technical Summary

The Brew & Bean Coffee Co. digital transformation employs a **cloud-native microservices architecture** deployed on **Azure** with a **dual-queue service system** at its core. The frontend combines an **Angular web application** for staff management and **Ionic mobile app** for customer ordering, both communicating through a **Spring Boot REST API** backend. Key integration points include **real-time order synchronization** between customer mobile orders and staff touchscreen interfaces, **MongoDB Atlas** for flexible order and customer data storage, and **Azure Service Bus** for reliable queue management. The **Azure App Service** hosts the API with **Azure CDN** delivering the frontend applications globally, while **Docker containers** ensure consistent deployment across development, staging, and production environments. This architecture directly achieves PRD goals by enabling the dual-queue system that reduces wait times from 8 minutes to under 3 minutes while supporting data-driven decision making across all 5 locations.

### Platform and Infrastructure Choice

Based on the brainstorming session's technical analysis and PRD requirements, I'm presenting platform options:

**Option 1: Azure Full Stack (Recommended)**
- **Pros:** Enterprise-grade security, excellent Spring Boot integration, built-in monitoring, global CDN, seamless CI/CD with Azure DevOps
- **Cons:** Vendor lock-in, potentially higher costs, learning curve for Azure services
- **Services:** Azure App Service, Azure Cosmos DB (MongoDB API), Azure Service Bus, Azure CDN, Azure Application Insights

**Option 2: AWS Full Stack**
- **Pros:** Largest cloud ecosystem, mature services, extensive documentation, broad industry adoption
- **Cons:** Complexity of service selection, potential cost optimization challenges
- **Services:** Elastic Beanstalk, DocumentDB, SQS, CloudFront, CloudWatch

**Option 3: Google Cloud Platform**
- **Pros:** Strong MongoDB support, excellent developer experience, competitive pricing, strong AI/ML capabilities for future analytics
- **Cons:** Smaller enterprise market share, fewer Spring Boot specific tools
- **Services:** App Engine, MongoDB Atlas, Pub/Sub, Cloud CDN, Cloud Monitoring

**Recommendation:** **Azure Full Stack** - aligns with brainstorming session analysis, provides enterprise-grade capabilities needed for 5-location scaling, and offers excellent Spring Boot ecosystem integration.

**Platform:** Azure
**Key Services:** Azure App Service, Azure Cosmos DB (MongoDB API), Azure Service Bus, Azure CDN, Azure Application Insights
**Deployment Regions:** Primary: East US, Secondary: West US (for redundancy and performance across locations)

### Repository Structure

**Structure:** Monorepo with workspace management
**Monorepo Tool:** npm workspaces (lightweight, no additional tooling overhead)
**Package Organization:** Apps (web, mobile, api) + shared packages (types, utils, ui-components)

This approach enables:
- Shared TypeScript interfaces between frontend and backend
- Consistent versioning across all applications
- Simplified dependency management
- Atomic commits across full-stack changes

### High Level Architecture Diagram

```mermaid
graph TB
    subgraph "Customer Interfaces"
        MW[Mobile App<br/>Ionic]
        WA[Web App<br/>Angular]
    end

    subgraph "Staff Interfaces"
        ST[Staff Touchscreen<br/>Angular PWA]
    end

    subgraph "Azure Cloud Platform"
        CDN[Azure CDN<br/>Global Distribution]
        LB[Load Balancer<br/>Azure App Gateway]
        API[Spring Boot API<br/>Azure App Service]
        SB[Azure Service Bus<br/>Queue Management]
        DB[(Azure Cosmos DB<br/>MongoDB API)]
        MON[Application Insights<br/>Monitoring]
    end

    subgraph "External Systems"
        POS[Existing POS<br/>Nightly Sync]
        PAYMENT[Payment Gateway<br/>Stripe/Square]
    end

    MW --> CDN
    WA --> CDN
    ST --> CDN
    CDN --> LB
    LB --> API
    API --> SB
    API --> DB
    API --> POS
    API --> PAYMENT
    API --> MON

    classDef azure fill:#0078d4,stroke:#fff,color:#fff
    classDef app fill:#28a745,stroke:#fff,color:#fff
    classDef external fill:#ffc107,stroke:#000,color:#000

    class CDN,LB,API,SB,DB,MON azure
    class MW,WA,ST app
    class POS,PAYMENT external
```

### Architectural Patterns

- **Jamstack Architecture:** Static Angular builds with serverless-like API deployment - _Rationale:_ Optimal performance for customer-facing applications with global CDN distribution
- **Event-Driven Architecture:** Azure Service Bus for order queue management - _Rationale:_ Enables real-time dual-queue system with reliable message delivery between customer orders and staff interfaces
- **Repository Pattern:** Abstract data access logic in Spring Boot services - _Rationale:_ Enables testing and future database migration flexibility while maintaining clean separation of concerns
- **Component-Based UI:** Reusable Angular components with TypeScript - _Rationale:_ Maintainability and consistency across web, mobile, and staff interfaces
- **API Gateway Pattern:** Single Spring Boot API entry point - _Rationale:_ Centralized authentication, rate limiting, and monitoring for all client applications
- **CQRS Pattern:** Separate read/write models for order management - _Rationale:_ Optimizes performance for high-frequency order reads vs occasional order writes

## Tech Stack

This is the **DEFINITIVE technology selection** for the entire project - the single source of truth that all development must follow.

### Technology Stack Table

| Category | Technology | Version | Purpose | Rationale |
|----------|------------|---------|---------|-----------|
| Frontend Language | TypeScript | 5.x | Type-safe web/mobile development | Strong typing prevents runtime errors, excellent IDE support, seamless Angular integration |
| Frontend Framework | **Angular** | **20.x** | Web application and PWA development | Latest stable version with improved performance, signal-based reactivity, enhanced SSR capabilities |
| UI Component Library | **Angular Material** | **20.x** | Consistent UI components | Google-maintained, accessibility compliant, integrates seamlessly with Angular 20 |
| State Management | **NgRx** | **20.x** | Predictable state management | Latest version with signal support, enhanced DevTools, improved performance |
| Backend Language | Java | 21 LTS | Enterprise API development | Long-term support, excellent Spring ecosystem, strong typing, enterprise adoption |
| Backend Framework | Spring Boot | 3.2.x | REST API and microservices | Industry standard, comprehensive ecosystem, excellent Azure integration, built-in security |
| API Style | REST | OpenAPI 3.0 | HTTP-based API communication | Well-understood standard, excellent tooling, easy client generation |
| Database | MongoDB | 7.x | Flexible document storage | Schema flexibility for evolving order structures, excellent Azure Cosmos DB integration |
| Cache | Redis | 7.x | Session and application caching | High-performance caching, Azure Redis Cache integration, supports complex data structures |
| File Storage | Azure Blob Storage | Latest | Image and document storage | Scalable cloud storage, CDN integration, cost-effective for static assets |
| Authentication | Azure AD B2C | Latest | Customer and staff authentication | Enterprise-grade identity, social login support, seamless Azure integration |
| Frontend Testing | **Jest + Angular Testing Utilities** | **Latest (v20)** | Unit and integration testing | Angular 20 native testing, excellent TypeScript support, improved test performance |
| Backend Testing | JUnit 5 + Mockito | Latest | Unit and integration testing | Java testing standard, excellent Spring Boot integration, comprehensive mocking |
| E2E Testing | Playwright | Latest | End-to-end testing | Cross-browser testing, excellent debugging, handles modern web apps |
| Build Tool | Gradle | 8.x | Backend build and dependency management | Flexible build system, excellent Spring Boot integration, dependency optimization |
| Bundler | **Angular CLI + Vite** | **Latest (v20)** | Frontend build and optimization | Angular 20's new Vite-based build system, faster development builds, improved HMR |
| IaC Tool | Azure Resource Manager (ARM) | Latest | Infrastructure as code | Native Azure tooling, JSON-based templates, integrated deployment |
| CI/CD | Azure DevOps | Latest | Continuous integration and deployment | Integrated Azure ecosystem, excellent Spring Boot/Angular support, comprehensive pipeline features |
| Monitoring | Azure Application Insights | Latest | Application performance monitoring | Real-time monitoring, excellent Spring Boot integration, custom dashboards |
| Logging | SLF4J + Logback | Latest | Structured logging | Java logging standard, excellent Spring Boot integration, structured output for monitoring |
| CSS Framework | Angular Material + Custom SCSS | Latest | Responsive styling | Material Design consistency, Angular integration, custom branding capabilities |

### Additional Technology Considerations

**Mobile Development:**
- **Ionic Framework 8.x** for mobile app development
- **Capacitor 6.x** for native device access
- **Rationale:** Leverages existing Angular expertise, code sharing with web app, native performance for coffee shop operations

**Queue Management:**
- **Azure Service Bus** for reliable message queuing
- **Rationale:** Enterprise-grade reliability for order processing, excellent Spring Boot integration, built-in retry mechanisms

**Payment Processing:**
- **Stripe API** for payment processing
- **Rationale:** Developer-friendly, comprehensive documentation, handles PCI compliance, excellent mobile integration

## Data Models

Based on the PRD requirements and dual-queue service system, I'm defining the core business entities that will be shared between frontend and backend.

### User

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

#### TypeScript Interface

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

#### Relationships
- One-to-many with Order (user can have multiple orders)
- One-to-many with RecurringOrder (user can have multiple recurring orders)
- Many-to-one with Location (user has preferred location)

### Order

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

#### TypeScript Interface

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

#### Relationships
- Many-to-one with User (order belongs to one user)
- Many-to-one with Location (order belongs to one location)
- One-to-many with OrderItem (order contains multiple items)

### Product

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

#### TypeScript Interface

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

#### Relationships
- One-to-many with OrderItem (product can be in multiple orders)
- One-to-many with LocationAvailability (product availability per location)

### Location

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

#### TypeScript Interface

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

#### Relationships
- One-to-many with Order (location has multiple orders)
- One-to-many with User (location has preferred customers)
- Many-to-one with User (location has one manager)

## API Specification

Based on the REST API choice from the Tech Stack and the data models defined above, I'm creating a comprehensive OpenAPI 3.0 specification for the Brew & Bean Coffee Co. dual-queue system.

### REST API Specification

```yaml
openapi: 3.0.0
info:
  title: Brew & Bean Coffee Co. API
  version: 1.0.0
  description: REST API for dual-queue coffee ordering system supporting mobile, web, and staff interfaces
  contact:
    name: API Support
    email: api-support@brewbeancoffe.com
servers:
  - url: https://api.brewbeancoffee.com/v1
    description: Production server
  - url: https://staging-api.brewbeancoffee.com/v1
    description: Staging server
  - url: http://localhost:8080/v1
    description: Local development server

security:
  - BearerAuth: []

paths:
  # Authentication Endpoints
  /auth/login:
    post:
      summary: User authentication
      tags: [Authentication]
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                email:
                  type: string
                  format: email
                password:
                  type: string
                  minLength: 8
              required: [email, password]
      responses:
        '200':
          description: Authentication successful
          content:
            application/json:
              schema:
                type: object
                properties:
                  accessToken:
                    type: string
                  refreshToken:
                    type: string
                  user:
                    $ref: '#/components/schemas/User'
        '401':
          $ref: '#/components/responses/Unauthorized'

  /auth/register:
    post:
      summary: User registration
      tags: [Authentication]
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                email:
                  type: string
                  format: email
                firstName:
                  type: string
                lastName:
                  type: string
                phone:
                  type: string
                password:
                  type: string
                  minLength: 8
              required: [email, firstName, lastName, phone, password]
      responses:
        '201':
          description: User created successfully
        '400':
          $ref: '#/components/responses/BadRequest'

  # Order Management - Core dual-queue functionality
  /orders:
    get:
      summary: Get user's orders or all orders (staff)
      tags: [Orders]
      parameters:
        - name: locationId
          in: query
          schema:
            type: string
        - name: status
          in: query
          schema:
            $ref: '#/components/schemas/OrderStatus'
        - name: queueType
          in: query
          schema:
            $ref: '#/components/schemas/QueueType'
      responses:
        '200':
          description: List of orders
          content:
            application/json:
              schema:
                type: object
                properties:
                  orders:
                    type: array
                    items:
                      $ref: '#/components/schemas/Order'
                  totalCount:
                    type: integer

    post:
      summary: Create new order
      tags: [Orders]
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                locationId:
                  type: string
                queueType:
                  $ref: '#/components/schemas/QueueType'
                items:
                  type: array
                  items:
                    $ref: '#/components/schemas/OrderItemRequest'
                specialInstructions:
                  type: string
                pickupName:
                  type: string
              required: [locationId, queueType, items, pickupName]
      responses:
        '201':
          description: Order created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Order'

  /orders/{orderId}:
    get:
      summary: Get order details
      tags: [Orders]
      parameters:
        - name: orderId
          in: path
          required: true
          schema:
            type: string
      responses:
        '200':
          description: Order details
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Order'

    patch:
      summary: Update order status (staff only)
      tags: [Orders]
      parameters:
        - name: orderId
          in: path
          required: true
          schema:
            type: string
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                status:
                  $ref: '#/components/schemas/OrderStatus'
                estimatedReadyTime:
                  type: string
                  format: date-time
      responses:
        '200':
          description: Order updated successfully

  # Queue Management - Real-time queue status
  /locations/{locationId}/queue:
    get:
      summary: Get real-time queue status
      tags: [Queue Management]
      parameters:
        - name: locationId
          in: path
          required: true
          schema:
            type: string
      responses:
        '200':
          description: Current queue status
          content:
            application/json:
              schema:
                type: object
                properties:
                  online:
                    type: object
                    properties:
                      currentLength:
                        type: integer
                      estimatedWaitTime:
                        type: integer
                      averageServiceTime:
                        type: number
                  walkin:
                    type: object
                    properties:
                      currentLength:
                        type: integer
                      estimatedWaitTime:
                        type: integer

  # Product Management
  /products:
    get:
      summary: Get available products
      tags: [Products]
      parameters:
        - name: locationId
          in: query
          required: true
          schema:
            type: string
        - name: category
          in: query
          schema:
            $ref: '#/components/schemas/ProductCategory'
      responses:
        '200':
          description: List of available products
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Product'

  # Location Management
  /locations:
    get:
      summary: Get all locations
      tags: [Locations]
      security: []
      responses:
        '200':
          description: List of locations
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Location'

  /locations/{locationId}/operating-status:
    get:
      summary: Get location operating status
      tags: [Locations]
      security: []
      parameters:
        - name: locationId
          in: path
          required: true
          schema:
            type: string
      responses:
        '200':
          description: Location operating status
          content:
            application/json:
              schema:
                type: object
                properties:
                  isOpen:
                    type: boolean
                  openingTime:
                    type: string
                    format: time
                  closingTime:
                    type: string
                    format: time
                  queueStatus:
                    $ref: '#/components/schemas/QueueLength'

components:
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT

  schemas:
    User:
      type: object
      properties:
        id:
          type: string
        email:
          type: string
          format: email
        firstName:
          type: string
        lastName:
          type: string
        phone:
          type: string
        role:
          $ref: '#/components/schemas/UserRole'
        loyaltyLevel:
          $ref: '#/components/schemas/LoyaltyLevel'
        preferredLocation:
          type: string
        createdAt:
          type: string
          format: date-time
        lastLoginAt:
          type: string
          format: date-time
        isActive:
          type: boolean

    Order:
      type: object
      properties:
        id:
          type: string
        userId:
          type: string
        locationId:
          type: string
        queueType:
          $ref: '#/components/schemas/QueueType'
        status:
          $ref: '#/components/schemas/OrderStatus'
        items:
          type: array
          items:
            $ref: '#/components/schemas/OrderItem'
        totalAmount:
          type: number
        estimatedReadyTime:
          type: string
          format: date-time
        actualReadyTime:
          type: string
          format: date-time
        paymentStatus:
          $ref: '#/components/schemas/PaymentStatus'
        specialInstructions:
          type: string
        createdAt:
          type: string
          format: date-time
        pickupName:
          type: string

    # Enums
    UserRole:
      type: string
      enum: [customer, barista, manager, admin]

    LoyaltyLevel:
      type: string
      enum: [new, regular, loyal, vip]

    QueueType:
      type: string
      enum: [online, walkin]

    OrderStatus:
      type: string
      enum: [pending, confirmed, in_progress, ready, completed, cancelled]

    PaymentStatus:
      type: string
      enum: [pending, authorized, captured, failed, refunded]

    ProductCategory:
      type: string
      enum: [coffee, tea, food, merchandise]

  responses:
    BadRequest:
      description: Bad request
      content:
        application/json:
          schema:
            type: object
            properties:
              error:
                type: object
                properties:
                  code:
                    type: string
                  message:
                    type: string
                  details:
                    type: object
                  timestamp:
                    type: string
                    format: date-time
                  requestId:
                    type: string

    Unauthorized:
      description: Unauthorized
      content:
        application/json:
          schema:
            type: object
            properties:
              error:
                type: object
                properties:
                  code:
                    type: string
                    example: "UNAUTHORIZED"
                  message:
                    type: string
                    example: "Invalid or expired authentication token"
```

## Components

Based on the architectural patterns, tech stack, and data models, I'm defining the major logical components across the fullstack system with clear boundaries and interfaces.

### Frontend Components

#### Customer Mobile App (Ionic)

**Responsibility:** Provides customer-facing mobile ordering experience with real-time order tracking and loyalty features

**Key Interfaces:**
- Order placement and customization interface
- Real-time order status tracking
- Location selection and queue monitoring
- User authentication and profile management

**Dependencies:** API Client Service, Authentication Service, Push Notification Service

**Technology Stack:** Angular 20, Ionic 8, Capacitor 6, NgRx for state management, Angular Material components

#### Staff Touchscreen Interface (Angular PWA)

**Responsibility:** Enables baristas to manage dual-queue orders with touch-optimized workflow for kitchen operations

**Key Interfaces:**
- Dual-queue order dashboard (online vs walk-in)
- Order status management (confirmed → in_progress → ready)
- Queue length monitoring and time estimation
- Product availability management

**Dependencies:** API Client Service, Authentication Service, Real-time WebSocket Service

**Technology Stack:** Angular 20 PWA, Angular Material with touch-optimized components, NgRx for real-time state synchronization

#### Web Management Dashboard (Angular)

**Responsibility:** Provides managers and admins with analytics, reporting, and system configuration capabilities

**Key Interfaces:**
- Multi-location performance analytics
- Staff management and scheduling
- Product and menu configuration
- Customer feedback and loyalty analytics

**Dependencies:** API Client Service, Authentication Service, Reporting Service

**Technology Stack:** Angular 20, Angular Material with data visualization components, NgRx for complex state management

### Backend Components

#### Authentication Service

**Responsibility:** Handles user authentication, authorization, and session management across all client applications

**Key Interfaces:**
- JWT token generation and validation
- Role-based access control (RBAC)
- Azure AD B2C integration
- Password reset and account management

**Dependencies:** Azure AD B2C, User Repository, Redis Cache

**Technology Stack:** Spring Boot Security, JWT, Azure AD B2C SDK, Redis for session storage

#### Order Management Service

**Responsibility:** Core business logic for dual-queue order processing, status tracking, and workflow orchestration

**Key Interfaces:**
- Order creation and validation
- Queue routing (online vs walk-in)
- Order status lifecycle management
- Real-time order updates via WebSocket

**Dependencies:** Queue Service, Payment Service, Notification Service, Order Repository

**Technology Stack:** Spring Boot, Azure Service Bus integration, WebSocket support, MongoDB repositories

#### Queue Management Service

**Responsibility:** Manages dual-queue operations with real-time wait time calculations and load balancing

**Key Interfaces:**
- Queue length tracking and estimation
- Wait time calculation algorithms
- Queue rebalancing for optimal throughput
- Real-time queue status broadcasting

**Dependencies:** Azure Service Bus, Order Management Service, Analytics Service

**Technology Stack:** Spring Boot, Azure Service Bus, WebSocket for real-time updates, Redis for queue state caching

#### Payment Processing Service

**Responsibility:** Handles secure payment processing, refunds, and payment status management

**Key Interfaces:**
- Stripe payment processing integration
- Payment authorization and capture
- Refund processing
- Payment status webhooks

**Dependencies:** Stripe API, Order Management Service, Notification Service

**Technology Stack:** Spring Boot, Stripe Java SDK, webhook handling, secure credential management

#### Notification Service

**Responsibility:** Manages multi-channel customer notifications (push, SMS, email) for order updates

**Key Interfaces:**
- Push notification delivery (mobile apps)
- SMS notifications via Azure Communication Services
- Email notifications for receipts and updates
- Real-time WebSocket notifications (staff interface)

**Dependencies:** Azure Notification Hubs, Azure Communication Services, Order Management Service

**Technology Stack:** Spring Boot, Azure Notification Hubs, Azure Communication Services, WebSocket support

### Shared Components

#### API Gateway & Load Balancer

**Responsibility:** Single entry point for all API requests with authentication, rate limiting, and request routing

**Key Interfaces:**
- Request authentication and authorization
- Rate limiting and DDoS protection
- Request routing to appropriate services
- API versioning and deprecation management

**Dependencies:** Authentication Service, Azure Application Gateway

**Technology Stack:** Azure Application Gateway, Spring Boot filters, API versioning strategies

#### Data Access Layer

**Responsibility:** Abstracts database operations with repository patterns and data consistency management

**Key Interfaces:**
- MongoDB repository implementations
- Data validation and sanitization
- Transaction management for critical operations
- Database connection pooling and optimization

**Dependencies:** Azure Cosmos DB (MongoDB API), Redis Cache

**Technology Stack:** Spring Data MongoDB, connection pooling, validation annotations, caching strategies

### Component Diagrams

```mermaid
graph TB
    subgraph "Client Applications"
        MA[Mobile App<br/>Ionic + Angular]
        WA[Web Dashboard<br/>Angular]
        ST[Staff Touchscreen<br/>Angular PWA]
    end

    subgraph "API Gateway Layer"
        AG[Azure Application Gateway<br/>Load Balancer + Security]
    end

    subgraph "Backend Services"
        AUTH[Authentication Service<br/>Spring Boot + Azure AD B2C]
        ORDER[Order Management Service<br/>Spring Boot + Business Logic]
        QUEUE[Queue Management Service<br/>Spring Boot + Azure Service Bus]
        PAY[Payment Service<br/>Spring Boot + Stripe]
        NOTIFY[Notification Service<br/>Spring Boot + Azure Services]
    end

    subgraph "Data Layer"
        DAL[Data Access Layer<br/>Spring Data MongoDB]
        MONGO[(Azure Cosmos DB<br/>MongoDB API)]
        REDIS[(Redis Cache<br/>Session + Queue State)]
    end

    subgraph "External Services"
        STRIPE[Stripe Payment API]
        AZURE_AD[Azure AD B2C]
        AZURE_NOTIFY[Azure Notification Hubs]
        AZURE_SMS[Azure Communication Services]
    end

    MA --> AG
    WA --> AG
    ST --> AG

    AG --> AUTH
    AG --> ORDER
    AG --> QUEUE
    AG --> PAY
    AG --> NOTIFY

    AUTH --> AZURE_AD
    AUTH --> DAL
    ORDER --> DAL
    ORDER --> QUEUE
    ORDER --> PAY
    ORDER --> NOTIFY
    QUEUE --> REDIS
    PAY --> STRIPE
    NOTIFY --> AZURE_NOTIFY
    NOTIFY --> AZURE_SMS

    DAL --> MONGO
    DAL --> REDIS

    classDef frontend fill:#e1f5fe,stroke:#0277bd,color:#000
    classDef backend fill:#f3e5f5,stroke:#7b1fa2,color:#000
    classDef data fill:#e8f5e8,stroke:#2e7d32,color:#000
    classDef external fill:#fff3e0,stroke:#ef6c00,color:#000

    class MA,WA,ST frontend
    class AG,AUTH,ORDER,QUEUE,PAY,NOTIFY backend
    class DAL,MONGO,REDIS data
    class STRIPE,AZURE_AD,AZURE_NOTIFY,AZURE_SMS external
```

## External APIs

Based on the PRD requirements and component design, I've identified several external service integrations required for the dual-queue coffee ordering system.

### Stripe Payment API

- **Purpose:** Secure payment processing for online orders with PCI compliance and mobile-optimized checkout
- **Documentation:** https://stripe.com/docs/api
- **Base URL(s):** https://api.stripe.com/v1
- **Authentication:** Bearer token (API keys) with webhook signature verification
- **Rate Limits:** 100 requests/second per API key, burst capacity of 1000 requests

**Key Endpoints Used:**
- `POST /payment_intents` - Create payment intent for mobile/web checkout
- `POST /payment_intents/{id}/confirm` - Confirm payment after customer authorization
- `POST /refunds` - Process refunds for cancelled orders
- `GET /payment_intents/{id}` - Retrieve payment status for order updates

**Integration Notes:** Stripe webhooks will be configured to update order payment status in real-time. Mobile apps will use Stripe's native SDKs for secure card collection. Web interface will use Stripe Elements for PCI-compliant payment forms.

### Azure Active Directory B2C API

- **Purpose:** Customer and staff authentication with social login support and enterprise-grade security
- **Documentation:** https://docs.microsoft.com/en-us/azure/active-directory-b2c/
- **Base URL(s):** https://{tenant}.b2clogin.com/{tenant}.onmicrosoft.com/oauth2/v2.0/
- **Authentication:** OAuth 2.0 with client credentials and PKCE for mobile
- **Rate Limits:** 1000 requests/minute per tenant

**Key Endpoints Used:**
- `POST /authorize` - Initiate OAuth flow for user authentication
- `POST /token` - Exchange authorization code for access tokens
- `POST /token` - Refresh expired access tokens
- `GET /userinfo` - Retrieve user profile information

**Integration Notes:** Configured with custom user flows for customer registration and staff login. Social providers (Google, Apple) enabled for customer convenience. Staff accounts managed through Azure AD with role-based access control.

### Azure Notification Hubs API

- **Purpose:** Cross-platform push notifications for real-time order status updates to mobile apps
- **Documentation:** https://docs.microsoft.com/en-us/azure/notification-hubs/
- **Base URL(s):** https://{namespace}.servicebus.windows.net/{hubname}/
- **Authentication:** Shared Access Signature (SAS) tokens
- **Rate Limits:** 10 million pushes/month on standard tier

**Key Endpoints Used:**
- `POST /messages` - Send targeted push notifications to specific users
- `POST /messages` - Send broadcast notifications for system updates
- `GET /registrations` - Manage device registrations for push delivery
- `DELETE /registrations/{id}` - Remove device registrations on logout

**Integration Notes:** Separate notification templates for customers (order ready, estimated delays) and staff (new orders, system alerts). Device registration managed automatically through mobile app lifecycle. Fallback to SMS notifications if push delivery fails.

### Azure Communication Services API

- **Purpose:** SMS notifications for order updates and delivery confirmations when push notifications are unavailable
- **Documentation:** https://docs.microsoft.com/en-us/azure/communication-services/
- **Base URL(s):** https://{resource}.communication.azure.com/sms/
- **Authentication:** Azure AD service principal with communication services scope
- **Rate Limits:** 200 SMS/minute per phone number

**Key Endpoints Used:**
- `POST /messages` - Send SMS notifications for order status updates
- `GET /messages/{id}` - Check SMS delivery status
- `GET /phonenumbers` - Manage available phone numbers for sending

**Integration Notes:** Used as backup notification channel when push notifications fail or user preferences specify SMS. Templates for order confirmation, ready notification, and delay alerts. Phone number validation integrated with user registration.

### Azure Service Bus API

- **Purpose:** Reliable message queuing for dual-queue order management and inter-service communication
- **Documentation:** https://docs.microsoft.com/en-us/azure/service-bus-messaging/
- **Base URL(s):** https://{namespace}.servicebus.windows.net/
- **Authentication:** Shared Access Signature (SAS) tokens with queue-specific permissions
- **Rate Limits:** 2000 messages/second per messaging unit

**Key Endpoints Used:**
- `POST /{queuename}/messages` - Add new orders to appropriate queue (online/walkin)
- `DELETE /{queuename}/messages/{id}` - Remove completed orders from queue
- `GET /{queuename}/messages/peek` - Preview queue contents for staff dashboard
- `POST /{queuename}/messages/{id}/deadletter` - Handle failed order processing

**Integration Notes:** Separate queues for online and walk-in orders enable dual-queue architecture. Dead letter queues configured for failed order processing. Message TTL set to prevent stale orders. Queue depth monitoring provides real-time wait time estimates.

### Azure Cosmos DB MongoDB API

- **Purpose:** Globally distributed document database for order, user, and product data with automatic scaling
- **Documentation:** https://docs.microsoft.com/en-us/azure/cosmos-db/mongodb/
- **Base URL(s):** mongodb://{account}.mongo.cosmos.azure.com:10255/
- **Authentication:** Connection string with primary/secondary keys
- **Rate Limits:** Based on provisioned RU/s (Request Units per second)

**Key Endpoints Used:**
- MongoDB wire protocol operations (find, insert, update, delete)
- Aggregation pipelines for analytics queries
- Change streams for real-time data synchronization
- Index management for query optimization

**Integration Notes:** Multi-region replication ensures low latency across all 5 coffee shop locations. Automatic failover configured for high availability. Change streams trigger real-time updates to staff interfaces. Partitioned by locationId for optimal performance.

## Core Workflows

Illustrating the key system workflows that demonstrate the dual-queue architecture and component interactions.

### Customer Online Order Workflow

```mermaid
sequenceDiagram
    participant C as Customer Mobile App
    participant AG as API Gateway
    participant AUTH as Auth Service
    participant ORDER as Order Service
    participant QUEUE as Queue Service
    participant PAY as Payment Service
    participant NOTIFY as Notification Service
    participant STAFF as Staff Interface

    C->>AG: GET /locations (find nearby)
    AG->>C: Return location list

    C->>AG: GET /products?locationId=123
    AG->>ORDER: Fetch products for location
    ORDER->>C: Return available products

    C->>AG: POST /auth/login
    AG->>AUTH: Validate credentials
    AUTH->>C: Return JWT token

    C->>AG: POST /orders (with items, location)
    AG->>AUTH: Validate JWT
    AG->>ORDER: Create order request

    ORDER->>QUEUE: Add to ONLINE queue
    ORDER->>PAY: Create payment intent
    PAY-->>ORDER: Payment intent created

    ORDER->>C: Return order with payment intent

    C->>PAY: Confirm payment (Stripe SDK)
    PAY-->>ORDER: Payment confirmed webhook

    ORDER->>QUEUE: Update order status to CONFIRMED
    QUEUE->>STAFF: Real-time order notification
    ORDER->>NOTIFY: Send confirmation notification
    NOTIFY->>C: Push notification sent

    Note over STAFF: Barista sees new order in online queue

    STAFF->>AG: PATCH /orders/{id} (status: IN_PROGRESS)
    AG->>ORDER: Update order status
    ORDER->>NOTIFY: Send status update
    NOTIFY->>C: "Order being prepared" notification

    STAFF->>AG: PATCH /orders/{id} (status: READY)
    AG->>ORDER: Update order status
    ORDER->>NOTIFY: Send ready notification
    NOTIFY->>C: "Order ready for pickup" notification

    Note over C: Customer arrives and picks up order

    STAFF->>AG: PATCH /orders/{id} (status: COMPLETED)
    AG->>ORDER: Complete order
    ORDER->>QUEUE: Remove from queue
```

### Walk-in Customer Workflow

```mermaid
sequenceDiagram
    participant WALK as Walk-in Customer
    participant STAFF as Staff Interface
    participant AG as API Gateway
    participant ORDER as Order Service
    participant QUEUE as Queue Service
    participant PAY as Payment Service

    Note over WALK: Customer approaches counter

    STAFF->>AG: POST /orders (queueType: WALKIN)
    AG->>ORDER: Create walk-in order
    ORDER->>QUEUE: Add to WALKIN queue
    ORDER->>STAFF: Return order confirmation

    Note over WALK: Customer pays at counter

    STAFF->>AG: PATCH /orders/{id} (paymentStatus: CAPTURED)
    AG->>ORDER: Update payment status
    ORDER->>QUEUE: Confirm order in walkin queue

    Note over STAFF: Order appears in walkin queue dashboard

    STAFF->>AG: PATCH /orders/{id} (status: IN_PROGRESS)
    AG->>ORDER: Update order status

    Note over WALK: Customer waits at counter/nearby

    STAFF->>AG: PATCH /orders/{id} (status: READY)
    AG->>ORDER: Update order status

    Note over STAFF: Staff calls pickup name
    Note over WALK: Customer receives order

    STAFF->>AG: PATCH /orders/{id} (status: COMPLETED)
    AG->>ORDER: Complete order
    ORDER->>QUEUE: Remove from queue
```

## Database Schema

Transforming the conceptual data models into concrete MongoDB document schemas with indexes, constraints, and relationships optimized for the dual-queue coffee ordering system.

### MongoDB Collection Schemas

#### Users Collection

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

#### Orders Collection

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

#### Products Collection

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

#### Locations Collection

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

## Frontend Architecture

Defining frontend-specific architecture details based on Angular 20, Ionic 8, and the dual-queue requirements.

### Component Architecture

#### Component Organization

```
src/
├── app/
│   ├── core/                          # Singleton services and guards
│   │   ├── auth/
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.guard.ts
│   │   │   └── role.guard.ts
│   │   ├── api/
│   │   │   ├── api.service.ts
│   │   │   └── interceptors/
│   │   └── queue/
│   │       ├── queue.service.ts
│   │       └── websocket.service.ts
│   ├── shared/                        # Shared components and utilities
│   │   ├── components/
│   │   │   ├── order-item/
│   │   │   ├── queue-status/
│   │   │   ├── product-card/
│   │   │   └── loading-spinner/
│   │   ├── pipes/
│   │   │   ├── currency.pipe.ts
│   │   │   └── time-estimate.pipe.ts
│   │   └── utils/
│   ├── features/                      # Feature modules
│   │   ├── orders/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   └── store/
│   │   ├── products/
│   │   ├── locations/
│   │   └── dashboard/ (staff only)
│   └── layouts/                       # Layout components
│       ├── customer-layout/
│       ├── staff-layout/
│       └── public-layout/
```

### State Management Architecture

#### State Structure

```typescript
// store/app.state.ts
import { User, Order, Product, Location, QueueStatus } from '@packages/shared/types';

export interface AppState {
  auth: AuthState;
  orders: OrdersState;
  products: ProductsState;
  locations: LocationsState;
  queue: QueueState;
  ui: UIState;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface OrdersState {
  entities: { [id: string]: Order };
  userOrders: string[];
  locationOrders: { [locationId: string]: string[] };
  currentOrder: string | null;
  loading: boolean;
  error: string | null;
}

export interface ProductsState {
  entities: { [id: string]: Product };
  byCategory: { [category: string]: string[] };
  byLocation: { [locationId: string]: string[] };
  loading: boolean;
  error: string | null;
}

export interface LocationsState {
  entities: { [id: string]: Location };
  currentLocation: string | null;
  nearbyLocations: string[];
  loading: boolean;
  error: string | null;
}

export interface QueueState {
  statusByLocation: { [locationId: string]: QueueStatus };
  realTimeUpdates: boolean;
  lastUpdated: Date | null;
}

export interface UIState {
  theme: 'light' | 'dark';
  sidenavOpen: boolean;
  activeTab: string;
  notifications: Notification[];
}
```

### Routing Architecture

#### Route Organization

```
/
├── public/                            # Public routes (no auth required)
│   ├── locations                      # Location finder
│   ├── menu/:locationId               # Public menu viewing
│   └── login                          # Authentication
├── customer/                          # Customer-only routes
│   ├── dashboard                      # Order history and status
│   ├── order/                         # Order management
│   │   ├── location                   # Location selection
│   │   ├── menu/:locationId           # Product selection
│   │   ├── cart                       # Order customization
│   │   ├── checkout                   # Payment processing
│   │   └── tracking/:orderId          # Order tracking
│   └── profile                        # User profile management
├── staff/                             # Staff-only routes (role guard)
│   ├── dashboard/:locationId          # Staff dashboard
│   ├── orders/                        # Order management
│   │   ├── queue                      # Dual-queue view
│   │   ├── history                    # Order history
│   │   └── details/:orderId           # Order details
│   └── location-settings              # Location configuration
└── admin/                             # Admin-only routes
    ├── analytics                      # Business analytics
    ├── locations                      # Location management
    ├── products                       # Product management
    └── users                          # User management
```

### Frontend Services Layer

#### API Client Setup

```typescript
// core/api/api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, retry } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { ApiResponse, PaginatedResponse } from '@packages/shared/types';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  get<T>(endpoint: string, params?: Record<string, any>): Observable<T> {
    const httpParams = this.buildParams(params);

    return this.http.get<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, { params: httpParams })
      .pipe(
        retry(3),
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, data)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  patch<T>(endpoint: string, data: any): Observable<T> {
    return this.http.patch<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, data)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<ApiResponse<T>>(`${this.baseUrl}${endpoint}`)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  private buildParams(params?: Record<string, any>): HttpParams {
    let httpParams = new HttpParams();

    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key].toString());
        }
      });
    }

    return httpParams;
  }

  private handleError = (error: any) => {
    console.error('API Error:', error);

    // Extract meaningful error message
    let errorMessage = 'An unexpected error occurred';

    if (error.error?.error?.message) {
      errorMessage = error.error.error.message;
    } else if (error.message) {
      errorMessage = error.message;
    }

    return throwError(() => new Error(errorMessage));
  };
}
```

## Backend Architecture

Defining backend-specific architecture details for the Spring Boot-based dual-queue coffee ordering system.

### Service Architecture

#### Controller/Route Organization

```
src/main/java/com/brewbean/api/
├── controllers/                       # REST API endpoints
│   ├── AuthController.java            # Authentication endpoints
│   ├── OrderController.java           # Order management
│   ├── ProductController.java         # Product catalog
│   ├── LocationController.java        # Location management
│   ├── QueueController.java           # Queue status and management
│   └── UserController.java            # User profile management
├── services/                          # Business logic layer
│   ├── auth/
│   │   ├── AuthService.java
│   │   ├── JwtService.java
│   │   └── AzureB2CService.java
│   ├── orders/
│   │   ├── OrderService.java
│   │   ├── OrderValidationService.java
│   │   └── OrderNotificationService.java
│   ├── queue/
│   │   ├── QueueManagementService.java
│   │   ├── QueueEstimationService.java
│   │   └── QueueRebalancingService.java
│   ├── payments/
│   │   └── PaymentService.java
│   └── notifications/
│       └── NotificationService.java
├── repositories/                      # Data access layer
│   ├── OrderRepository.java
│   ├── UserRepository.java
│   ├── ProductRepository.java
│   └── LocationRepository.java
├── models/                           # Domain entities
│   ├── Order.java
│   ├── User.java
│   ├── Product.java
│   └── Location.java
├── dto/                              # Data transfer objects
│   ├── requests/
│   └── responses/
├── config/                           # Configuration classes
│   ├── SecurityConfig.java
│   ├── MongoConfig.java
│   ├── WebSocketConfig.java
│   └── AzureConfig.java
└── exceptions/                       # Custom exceptions
    ├── GlobalExceptionHandler.java
    ├── OrderNotFoundException.java
    └── QueueCapacityExceededException.java
```

### Database Architecture

#### Data Access Layer (Repository Pattern)

```java
// repositories/OrderRepository.java
package com.brewbean.api.repositories;

import com.brewbean.api.models.Order;
import com.brewbean.api.enums.OrderStatus;
import com.brewbean.api.enums.QueueType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.mongodb.repository.Aggregation;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends MongoRepository<Order, String>, CustomOrderRepository {

    // Find orders by user
    Page<Order> findByUserIdOrderByCreatedAtDesc(String userId, Pageable pageable);

    // Find orders by location and status
    Page<Order> findByLocationIdAndStatusOrderByCreatedAtAsc(
        String locationId, OrderStatus status, Pageable pageable);

    // Find orders by location, status, and queue type
    Page<Order> findByLocationIdAndStatusAndQueueTypeOrderByCreatedAtAsc(
        String locationId, OrderStatus status, QueueType queueType, Pageable pageable);

    // Find active orders for queue management
    List<Order> findByLocationIdAndStatusInOrderByCreatedAtAsc(
        String locationId, List<OrderStatus> statuses);

    // Find orders assigned to specific barista
    List<Order> findByAssignedBaristaAndStatusIn(
        String baristaId, List<OrderStatus> statuses);

    // Count orders in queue
    @Query("{ 'locationId': ?0, 'queueType': ?1, 'status': { $in: ?2 } }")
    long countByLocationIdAndQueueTypeAndStatusIn(
        String locationId, QueueType queueType, List<OrderStatus> statuses);

    // Find orders ready for pickup notification
    @Query("{ 'status': 'READY', 'actualReadyTime': { $gte: ?0, $lte: ?1 } }")
    List<Order> findOrdersReadyForNotification(LocalDateTime start, LocalDateTime end);

    // Custom aggregation for analytics
    @Aggregation(pipeline = {
        "{ $match: { 'locationId': ?0, 'createdAt': { $gte: ?1, $lte: ?2 } } }",
        "{ $group: { '_id': '$queueType', 'totalOrders': { $sum: 1 }, 'avgWaitTime': { $avg: '$estimatedWaitTime' } } }"
    })
    List<QueueAnalytics> getQueueAnalyticsByLocation(
        String locationId, LocalDateTime startDate, LocalDateTime endDate);
}
```

### Authentication and Authorization

#### Auth Flow

```mermaid
sequenceDiagram
    participant Client as Client App
    participant API as Spring Boot API
    participant Azure as Azure AD B2C
    participant JWT as JWT Service
    participant DB as MongoDB

    Client->>API: POST /auth/login (email, password)
    API->>Azure: Validate credentials
    Azure-->>API: User profile + Azure tokens

    API->>DB: Find/create user record
    DB-->>API: User entity

    API->>JWT: Generate JWT with user claims
    JWT-->>API: Signed JWT token

    API-->>Client: { accessToken, refreshToken, user }

    Note over Client: Store tokens securely

    Client->>API: Authenticated request (Bearer token)
    API->>JWT: Validate JWT signature
    JWT-->>API: Claims + user info

    API->>API: Check role-based permissions
    API-->>Client: Authorized response

    alt Token expired
        Client->>API: Refresh token request
        API->>JWT: Validate refresh token
        JWT-->>API: New access token
        API-->>Client: New tokens
    end
```

## Unified Project Structure

Creating a monorepo structure that accommodates both frontend and backend applications with shared packages and consistent tooling.

```
brew-bean-coffee/
├── .github/                           # CI/CD workflows
│   └── workflows/
│       ├── ci.yaml                    # Continuous integration
│       ├── deploy-staging.yaml        # Staging deployment
│       └── deploy-production.yaml     # Production deployment
├── apps/                              # Application packages
│   ├── mobile/                        # Customer mobile app (Ionic + Angular)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── core/              # Core services and guards
│   │   │   │   ├── features/          # Feature modules
│   │   │   │   │   ├── orders/
│   │   │   │   │   ├── products/
│   │   │   │   │   ├── locations/
│   │   │   │   │   └── profile/
│   │   │   │   ├── shared/            # Shared components
│   │   │   │   └── layouts/           # Layout components
│   │   │   ├── assets/                # Static assets
│   │   │   ├── environments/          # Environment configs
│   │   │   └── theme/                 # Ionic theming
│   │   ├── android/                   # Android build artifacts
│   │   ├── ios/                       # iOS build artifacts
│   │   ├── capacitor.config.ts        # Capacitor configuration
│   │   ├── ionic.config.json          # Ionic configuration
│   │   ├── angular.json               # Angular CLI config
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── web/                           # Customer web app + Staff dashboard
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── core/              # Core services and guards
│   │   │   │   ├── features/
│   │   │   │   │   ├── customer/      # Customer-facing features
│   │   │   │   │   │   ├── orders/
│   │   │   │   │   │   ├── products/
│   │   │   │   │   │   └── locations/
│   │   │   │   │   ├── staff/         # Staff-facing features
│   │   │   │   │   │   ├── dashboard/
│   │   │   │   │   │   ├── queue-management/
│   │   │   │   │   │   └── orders/
│   │   │   │   │   └── admin/         # Admin-only features
│   │   │   │   │       ├── analytics/
│   │   │   │   │       ├── locations/
│   │   │   │   │       └── users/
│   │   │   │   ├── shared/            # Shared components
│   │   │   │   └── layouts/           # Layout components
│   │   │   ├── assets/                # Static assets
│   │   │   ├── environments/          # Environment configs
│   │   │   └── styles/                # Global styles
│   │   ├── angular.json               # Angular CLI config
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── api/                           # Backend Spring Boot application
│       ├── src/main/java/com/brewbean/api/
│       │   ├── controllers/           # REST API controllers
│       │   │   ├── AuthController.java
│       │   │   ├── OrderController.java
│       │   │   ├── ProductController.java
│       │   │   ├── LocationController.java
│       │   │   └── QueueController.java
│       │   ├── services/              # Business logic services
│       │   │   ├── auth/
│       │   │   ├── orders/
│       │   │   ├── queue/
│       │   │   ├── payments/
│       │   │   └── notifications/
│       │   ├── repositories/          # Data access layer
│       │   │   ├── OrderRepository.java
│       │   │   ├── UserRepository.java
│       │   │   ├── ProductRepository.java
│       │   │   └── LocationRepository.java
│       │   ├── models/                # Domain entities
│       │   │   ├── Order.java
│       │   │   ├── User.java
│       │   │   ├── Product.java
│       │   │   └── Location.java
│       │   ├── dto/                   # Data transfer objects
│       │   │   ├── requests/
│       │   │   └── responses/
│       │   ├── config/                # Spring configuration
│       │   │   ├── SecurityConfig.java
│       │   │   ├── MongoConfig.java
│       │   │   ├── WebSocketConfig.java
│       │   │   └── AzureConfig.java
│       │   ├── security/              # Security components
│       │   │   ├── JwtAuthenticationFilter.java
│       │   │   ├── UserPrincipal.java
│       │   │   └── CustomUserDetailsService.java
│       │   ├── exceptions/            # Exception handling
│       │   │   ├── GlobalExceptionHandler.java
│       │   │   └── custom exceptions/
│       │   └── BrewBeanApiApplication.java
│       ├── src/main/resources/
│       │   ├── application.yml        # Spring Boot configuration
│       │   ├── application-dev.yml    # Development config
│       │   ├── application-staging.yml # Staging config
│       │   ├── application-prod.yml   # Production config
│       │   └── static/                # Static resources
│       ├── src/test/java/             # Unit and integration tests
│       │   ├── controllers/
│       │   ├── services/
│       │   └── repositories/
│       ├── build.gradle               # Gradle build configuration
│       ├── Dockerfile                 # Container configuration
│       └── docker-compose.yml         # Local development stack
├── packages/                          # Shared packages
│   ├── shared/                        # Shared types and utilities
│   │   ├── src/
│   │   │   ├── types/                 # TypeScript interfaces
│   │   │   │   ├── user.types.ts
│   │   │   │   ├── order.types.ts
│   │   │   │   ├── product.types.ts
│   │   │   │   ├── location.types.ts
│   │   │   │   ├── queue.types.ts
│   │   │   │   └── api.types.ts
│   │   │   ├── constants/             # Shared constants
│   │   │   │   ├── order-status.ts
│   │   │   │   ├── user-roles.ts
│   │   │   │   └── queue-types.ts
│   │   │   ├── utils/                 # Shared utility functions
│   │   │   │   ├── date.utils.ts
│   │   │   │   ├── currency.utils.ts
│   │   │   │   ├── validation.utils.ts
│   │   │   │   └── format.utils.ts
│   │   │   ├── validators/            # Common validation schemas
│   │   │   │   ├── order.validators.ts
│   │   │   │   ├── user.validators.ts
│   │   │   │   └── common.validators.ts
│   │   │   └── index.ts               # Main export file
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── ui/                            # Shared UI components library
│   │   ├── src/
│   │   │   ├── components/            # Reusable UI components
│   │   │   │   ├── buttons/
│   │   │   │   │   ├── primary-button/
│   │   │   │   │   ├── secondary-button/
│   │   │   │   │   └── icon-button/
│   │   │   │   ├── forms/
│   │   │   │   │   ├── input-field/
│   │   │   │   │   ├── select-field/
│   │   │   │   │   └── checkbox-field/
│   │   │   │   ├── cards/
│   │   │   │   │   ├── order-card/
│   │   │   │   │   ├── product-card/
│   │   │   │   │   └── location-card/
│   │   │   │   ├── navigation/
│   │   │   │   │   ├── header/
│   │   │   │   │   ├── sidebar/
│   │   │   │   │   └── breadcrumb/
│   │   │   │   └── feedback/
│   │   │   │       ├── loading-spinner/
│   │   │   │       ├── error-message/
│   │   │   │       └── success-message/
│   │   │   ├── styles/                # Shared styling
│   │   │   │   ├── themes/
│   │   │   │   │   ├── light-theme.scss
│   │   │   │   │   └── dark-theme.scss
│   │   │   │   ├── mixins/
│   │   │   │   │   ├── breakpoints.scss
│   │   │   │   │   ├── animations.scss
│   │   │   │   │   └── typography.scss
│   │   │   │   └── variables/
│   │   │   │       ├── colors.scss
│   │   │   │       ├── spacing.scss
│   │   │   │       └── typography.scss
│   │   │   ├── icons/                 # Icon components
│   │   │   └── index.ts               # Main export file
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── config/                        # Shared configuration packages
│       ├── eslint/                    # ESLint configurations
│       │   ├── base.js                # Base ESLint config
│       │   ├── angular.js             # Angular-specific rules
│       │   ├── typescript.js          # TypeScript rules
│       │   └── package.json
│       ├── typescript/                # TypeScript configurations
│       │   ├── base.json              # Base TypeScript config
│       │   ├── angular.json           # Angular app config
│       │   ├── library.json           # Library config
│       │   └── package.json
│       └── jest/                      # Jest test configurations
│           ├── base.config.js         # Base Jest config
│           ├── angular.config.js      # Angular Jest config
│           └── package.json
├── infrastructure/                    # Infrastructure as Code
│   ├── azure/                         # Azure ARM templates
│   │   ├── resource-groups/
│   │   │   └── main.json
│   │   ├── app-services/
│   │   │   ├── api-service.json
│   │   │   └── web-service.json
│   │   ├── databases/
│   │   │   ├── cosmos-db.json
│   │   │   └── redis-cache.json
│   │   ├── storage/
│   │   │   └── blob-storage.json
│   │   ├── networking/
│   │   │   ├── cdn.json
│   │   │   └── load-balancer.json
│   │   └── monitoring/
│   │       ├── application-insights.json
│   │       └── log-analytics.json
│   ├── docker/                        # Docker configurations
│   │   ├── api/
│   │   │   ├── Dockerfile
│   │   │   └── docker-compose.yml
│   │   ├── web/
│   │   │   ├── Dockerfile
│   │   │   └── nginx.conf
│   │   └── development/
│   │       └── docker-compose.dev.yml
│   └── scripts/                       # Deployment scripts
│       ├── deploy-azure.sh
│       ├── setup-environment.sh
│       └── backup-database.sh
├── scripts/                           # Build and development scripts
│   ├── build/
│   │   ├── build-all.sh               # Build all applications
│   │   ├── build-mobile.sh            # Build mobile app
│   │   ├── build-web.sh               # Build web app
│   │   └── build-api.sh               # Build API
│   ├── dev/
│   │   ├── start-dev.sh               # Start development environment
│   │   ├── setup-local.sh             # Initial local setup
│   │   └── reset-db.sh                # Reset local database
│   ├── test/
│   │   ├── run-all-tests.sh           # Run all tests
│   │   ├── run-unit-tests.sh          # Unit tests only
│   │   ├── run-integration-tests.sh   # Integration tests
│   │   └── run-e2e-tests.sh           # End-to-end tests
│   └── deploy/
│       ├── deploy-staging.sh          # Deploy to staging
│       └── deploy-production.sh       # Deploy to production
├── docs/                              # Documentation
│   ├── prd.md                         # Product Requirements Document
│   ├── architecture.md                # This architecture document
│   ├── api/                           # API documentation
│   │   ├── openapi.yaml               # OpenAPI specification
│   │   └── postman-collection.json    # Postman collection
│   ├── deployment/                    # Deployment guides
│   │   ├── azure-setup.md
│   │   ├── local-development.md
│   │   └── production-deployment.md
│   ├── development/                   # Development guides
│   │   ├── getting-started.md
│   │   ├── coding-standards.md
│   │   ├── testing-strategy.md
│   │   └── contribution-guidelines.md
│   └── user/                          # User documentation
│       ├── customer-guide.md
│       └── staff-guide.md
├── tests/                             # Cross-application tests
│   ├── e2e/                           # End-to-end tests
│   │   ├── customer-journey/
│   │   │   ├── order-placement.spec.ts
│   │   │   ├── order-tracking.spec.ts
│   │   │   └── payment-flow.spec.ts
│   │   ├── staff-workflow/
│   │   │   ├── queue-management.spec.ts
│   │   │   ├── order-processing.spec.ts
│   │   │   └── multi-location.spec.ts
│   │   ├── admin-features/
│   │   │   ├── analytics.spec.ts
│   │   │   ├── user-management.spec.ts
│   │   │   └── location-management.spec.ts
│   │   ├── fixtures/                  # Test data
│   │   │   ├── users.json
│   │   │   ├── orders.json
│   │   │   └── products.json
│   │   ├── page-objects/              # Page object models
│   │   └── playwright.config.ts       # Playwright configuration
│   ├── integration/                   # Integration tests
│   │   ├── api/                       # API integration tests
│   │   └── database/                  # Database integration tests
│   └── performance/                   # Performance tests
│       ├── load-testing/
│       └── stress-testing/
├── .env.example                       # Environment template
├── .gitignore                         # Git ignore patterns
├── .npmrc                             # NPM configuration
├── package.json                       # Root package.json (monorepo)
├── tsconfig.base.json                 # Base TypeScript config
├── nx.json                            # Nx workspace configuration (if using Nx)
├── workspace.json                     # Workspace projects configuration
├── jest.config.js                     # Root Jest configuration
├── docker-compose.yml                 # Full stack development
├── docker-compose.prod.yml            # Production containers
├── README.md                          # Project overview and setup
└── CONTRIBUTING.md                    # Contribution guidelines
```

## Development Workflow

Defining the development setup and workflow for the fullstack dual-queue coffee ordering application.

### Local Development Setup

#### Prerequisites

```bash
# Required software versions
node --version          # v20.x or higher
npm --version           # v10.x or higher
java --version          # OpenJDK 21 LTS
gradle --version        # v8.x or higher
docker --version        # v24.x or higher
docker-compose --version # v2.x or higher

# Install Angular CLI globally
npm install -g @angular/cli@20

# Install Ionic CLI globally
npm install -g @ionic/cli@7

# Install global development tools
npm install -g concurrently
npm install -g cross-env
npm install -g rimraf

# Azure CLI (for infrastructure management)
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Verify installations
ng version
ionic --version
az --version
```

#### Initial Setup

```bash
# Clone repository
git clone https://github.com/brewbeancoffee/brew-bean-coffee.git
cd brew-bean-coffee

# Install all dependencies (monorepo)
npm install

# Setup environment files
cp .env.example .env
cp apps/web/.env.example apps/web/.env.local
cp apps/mobile/.env.example apps/mobile/.env.local
cp apps/api/src/main/resources/application-dev.yml.example apps/api/src/main/resources/application-dev.yml

# Build shared packages first
npm run build:shared

# Setup local database and services
docker-compose -f docker-compose.dev.yml up -d

# Wait for services to be ready
./scripts/dev/wait-for-services.sh

# Run database migrations and seed data
cd apps/api
./gradlew flywayMigrate
./gradlew bootRun --args='--spring.profiles.active=dev --seed-data=true'

# Setup mobile development (iOS/Android)
cd ../mobile
ionic capacitor add ios
ionic capacitor add android
ionic capacitor sync

# Return to root
cd ../..

# Verify setup
npm run test:setup-verification
```

#### Development Commands

```bash
# Start all services (full stack development)
npm run dev

# Start individual services
npm run dev:api          # Spring Boot API on :8080
npm run dev:web          # Angular web app on :4200
npm run dev:mobile       # Ionic mobile app on :8100

# Alternative: start with specific configurations
npm run dev:api -- --spring.profiles.active=dev,mock-payments
npm run dev:web -- --configuration=development
npm run dev:mobile -- --lab  # Opens Ionic Lab for device preview

# Database operations
npm run db:reset         # Reset local database
npm run db:seed          # Seed with test data
npm run db:migrate       # Run pending migrations

# Build operations
npm run build            # Build all applications
npm run build:dev        # Development builds (faster, with source maps)
npm run build:prod       # Production builds (optimized)

# Testing
npm run test             # Run all tests
npm run test:unit        # Unit tests only
npm run test:integration # Integration tests only
npm run test:e2e         # End-to-end tests only
npm run test:watch       # Watch mode for development

# Code quality
npm run lint             # Lint all projects
npm run lint:fix         # Auto-fix linting issues
npm run typecheck        # TypeScript type checking
npm run format           # Format code with Prettier

# Mobile development
npm run mobile:ios       # Run on iOS simulator
npm run mobile:android   # Run on Android emulator
npm run mobile:sync      # Sync Capacitor plugins
npm run mobile:build:ios # Build iOS app
npm run mobile:build:android # Build Android app

# Infrastructure (local)
npm run infra:up         # Start local infrastructure
npm run infra:down       # Stop local infrastructure
npm run infra:logs       # View infrastructure logs
npm run infra:clean      # Clean volumes and containers
```

### Environment Configuration

#### Required Environment Variables

```bash
# Frontend (.env.local for web/mobile)
# API Configuration
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_WS_BASE_URL=ws://localhost:8080/ws

# Authentication
VITE_AZURE_B2C_CLIENT_ID=your_b2c_client_id
VITE_AZURE_B2C_TENANT=your_tenant.onmicrosoft.com
VITE_AZURE_B2C_POLICY=B2C_1_signin_signup

# Payment Processing
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_stripe_key

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_NOTIFICATIONS=true
VITE_ENABLE_OFFLINE_MODE=true

# Backend (.env for API)
# Database Configuration
SPRING_DATA_MONGODB_URI=mongodb://localhost:27017/brewbean_dev
SPRING_DATA_MONGODB_DATABASE=brewbean_dev

# Redis Configuration
SPRING_REDIS_HOST=localhost
SPRING_REDIS_PORT=6379
SPRING_REDIS_PASSWORD=

# Azure Services
AZURE_B2C_CLIENT_ID=your_b2c_client_id
AZURE_B2C_CLIENT_SECRET=your_b2c_client_secret
AZURE_B2C_TENANT=your_tenant.onmicrosoft.com

# Payment Processing
STRIPE_SECRET_KEY=sk_test_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_webhook_secret

# Queue Management
AZURE_SERVICEBUS_CONNECTION_STRING=your_service_bus_connection

# Notification Services
AZURE_NOTIFICATION_HUB_CONNECTION_STRING=your_notification_hub_connection
AZURE_COMMUNICATION_SERVICES_CONNECTION_STRING=your_communication_services_connection

# Application Configuration
SPRING_PROFILES_ACTIVE=dev
LOGGING_LEVEL_COM_BREWBEAN=DEBUG
MANAGEMENT_ENDPOINTS_WEB_EXPOSURE_INCLUDE=health,info,metrics

# Shared Environment Variables
# Environment Identification
NODE_ENV=development
ENVIRONMENT=local

# CORS Configuration
CORS_ALLOWED_ORIGINS=http://localhost:4200,http://localhost:8100,capacitor://localhost,ionic://localhost

# Security
JWT_SECRET=your_jwt_secret_key_for_development
JWT_EXPIRATION=86400000

# File Upload
MAX_FILE_SIZE=10MB
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp

# Rate Limiting
RATE_LIMIT_REQUESTS_PER_MINUTE=100
RATE_LIMIT_BURST_CAPACITY=200
```

## Deployment Architecture

Defining deployment strategy based on the Azure platform choice for the dual-queue coffee ordering system.

### Deployment Strategy

**Frontend Deployment:**
- **Platform:** Azure Static Web Apps with Azure CDN
- **Build Command:** `ng build --configuration=production`
- **Output Directory:** `apps/web/dist/web`
- **CDN/Edge:** Azure CDN with global edge locations for optimal performance

**Backend Deployment:**
- **Platform:** Azure App Service (Linux containers)
- **Build Command:** `./gradlew bootJar`
- **Deployment Method:** Docker container deployment with Azure Container Registry
- **Auto-scaling:** Horizontal scaling based on CPU and memory metrics

**Mobile App Deployment:**
- **Platform:** App Store (iOS) and Google Play Store (Android)
- **Build Process:** Capacitor native builds with CI/CD automation
- **Distribution:** Progressive deployment with staged rollouts

**Database Deployment:**
- **Platform:** Azure Cosmos DB with MongoDB API
- **Scaling:** Automatic scaling based on Request Units (RU/s)
- **Backup:** Point-in-time restore with 30-day retention

### Environments

| Environment | Frontend URL | Backend URL | Purpose |
|-------------|--------------|-------------|---------|
| Development | http://localhost:4200 | http://localhost:8080 | Local development |
| Staging | https://staging.brewbeancoffee.com | https://api-staging.brewbeancoffee.com | Pre-production testing |
| Production | https://brewbeancoffee.com | https://api.brewbeancoffee.com | Live environment |

## Security and Performance

Defining security and performance considerations for the fullstack dual-queue coffee ordering application.

### Security Requirements

#### Frontend Security

**CSP Headers:**
```
Content-Security-Policy: default-src 'self';
script-src 'self' 'unsafe-inline' https://js.stripe.com https://checkout.stripe.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
img-src 'self' data: https://*.brewbeancoffee.com https://cdn.brewbeancoffee.com;
connect-src 'self' https://api.brewbeancoffee.com wss://api.brewbeancoffee.com https://api.stripe.com;
frame-src https://checkout.stripe.com https://js.stripe.com;
```

**XSS Prevention:**
- Angular's built-in XSS protection with DomSanitizer for dynamic content
- Input validation on all user-generated content (order notes, profile information)
- Output encoding for special characters in customer names and pickup instructions

**Secure Storage:**
- JWT tokens stored in httpOnly cookies for web applications
- Ionic Secure Storage for mobile token persistence
- No sensitive data stored in localStorage or sessionStorage
- Automatic token refresh with sliding expiration

#### Backend Security

**Input Validation:**
- Bean Validation (JSR-303) annotations on all DTOs and request objects
- Custom validators for business rules (order quantity limits, price validation)
- SQL injection prevention through parameterized queries and Spring Data abstractions
- File upload restrictions (size limits, allowed MIME types, virus scanning)

**Rate Limiting:**
```yaml
# Application rate limiting configuration
rate-limiting:
  global:
    requests-per-minute: 1000
    burst-capacity: 1500
  endpoints:
    /api/v1/auth/login:
      requests-per-minute: 10
      burst-capacity: 15
    /api/v1/orders:
      requests-per-minute: 60
      burst-capacity: 100
    /api/v1/products:
      requests-per-minute: 200
      burst-capacity: 300
  by-user:
    requests-per-minute: 100
    burst-capacity: 150
```

**CORS Policy:**
```java
@CrossOrigin(
    origins = {
        "https://brewbeancoffee.com",
        "https://staging.brewbeancoffee.com",
        "capacitor://localhost",
        "ionic://localhost"
    },
    allowedHeaders = {"Authorization", "Content-Type", "X-Requested-With"},
    methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.PATCH, RequestMethod.DELETE},
    allowCredentials = true,
    maxAge = 3600
)
```

#### Authentication Security

**Token Storage:**
- JWT access tokens with 15-minute expiration
- Refresh tokens with 7-day expiration, stored in httpOnly cookies
- Token rotation on refresh to prevent replay attacks
- Secure flag and SameSite=Strict for production cookies

**Session Management:**
- Stateless JWT-based authentication with distributed cache validation
- Concurrent session limits (max 3 active sessions per user)
- Session invalidation on password change or suspicious activity
- Device fingerprinting for anomaly detection

**Password Policy:**
- Minimum 8 characters with complexity requirements
- bcrypt hashing with cost factor 12
- Password history prevention (last 5 passwords)
- Account lockout after 5 failed attempts with exponential backoff

### Performance Optimization

#### Frontend Performance

**Bundle Size Target:**
- Initial bundle size < 250KB (gzipped)
- Lazy-loaded feature modules to reduce initial load
- Tree shaking and dead code elimination
- Dynamic imports for rarely used functionality

**Loading Strategy:**
```typescript
// Lazy loading with preloading strategy
const routes: Routes = [
  {
    path: 'orders',
    loadChildren: () => import('./features/orders/orders.module').then(m => m.OrdersModule),
    data: { preload: true }
  },
  {
    path: 'analytics',
    loadChildren: () => import('./features/analytics/analytics.module').then(m => m.AnalyticsModule),
    data: { preload: false } // Load on demand only
  }
];

// Custom preloading strategy
export class SelectivePreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<any>): Observable<any> {
    return route.data && route.data['preload'] ? load() : of(null);
  }
}
```

**Caching Strategy:**
- Service Worker caching for static assets (24-hour TTL)
- HTTP interceptor caching for product and location data (5-minute TTL)
- IndexedDB storage for offline order drafts
- Image optimization with WebP format and responsive sizing

#### Backend Performance

**Response Time Target:**
- API response time < 200ms for 95th percentile
- Database queries optimized with compound indexes
- Connection pooling with HikariCP (max 20 connections)
- Async processing for non-critical operations (notifications, analytics)

**Database Optimization:**
```javascript
// Optimized compound indexes for common queries
db.orders.createIndex({
  "locationId": 1,
  "status": 1,
  "queueType": 1,
  "createdAt": -1
});

db.orders.createIndex({
  "userId": 1,
  "createdAt": -1
});

db.products.createIndex({
  "category": 1,
  "isGloballyAvailable": 1
});

// Aggregation pipeline optimization
db.orders.aggregate([
  { $match: { "locationId": "loc_123", "createdAt": { $gte: startDate } } },
  { $group: {
      "_id": "$queueType",
      "totalOrders": { $sum: 1 },
      "avgWaitTime": { $avg: "$estimatedWaitTime" }
    }
  }
]);
```

**Caching Strategy:**
```java
// Redis caching configuration
@Configuration
@EnableCaching
public class CacheConfig {

    @Bean
    public CacheManager cacheManager(RedisConnectionFactory connectionFactory) {
        RedisCacheConfiguration config = RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(5))
            .serializeKeysWith(RedisSerializationContext.SerializationPair
                .fromSerializer(new StringRedisSerializer()))
            .serializeValuesWith(RedisSerializationContext.SerializationPair
                .fromSerializer(new GenericJackson2JsonRedisSerializer()));

        return RedisCacheManager.builder(connectionFactory)
            .cacheDefaults(config)
            .transactionAware()
            .build();
    }
}

// Cache implementation
@Service
public class ProductService {

    @Cacheable(value = "products", key = "#locationId")
    public List<Product> getProductsByLocation(String locationId) {
        return productRepository.findByLocationId(locationId);
    }

    @CacheEvict(value = "products", key = "#product.locationId")
    public Product updateProduct(Product product) {
        return productRepository.save(product);
    }
}
```

## Testing Strategy

Defining comprehensive testing approach for the fullstack dual-queue coffee ordering application.

### Testing Pyramid

```
                    E2E Tests
                   /         \
              Integration Tests
             /                 \
        Frontend Unit      Backend Unit
       /           \       /           \
   Component    Service  Controller   Service
     Tests      Tests     Tests       Tests
```

### Test Organization

#### Frontend Tests

```
apps/web/src/
├── app/
│   ├── features/
│   │   ├── orders/
│   │   │   ├── components/
│   │   │   │   ├── order-list/
│   │   │   │   │   ├── order-list.component.ts
│   │   │   │   │   ├── order-list.component.spec.ts
│   │   │   │   │   └── order-list.component.harness.ts
│   │   │   │   └── order-form/
│   │   │   │       ├── order-form.component.ts
│   │   │   │       ├── order-form.component.spec.ts
│   │   │   │       └── order-form.component.harness.ts
│   │   │   ├── services/
│   │   │   │   ├── orders.service.ts
│   │   │   │   ├── orders.service.spec.ts
│   │   │   │   └── orders.service.mock.ts
│   │   │   ├── store/
│   │   │   │   ├── orders.effects.spec.ts
│   │   │   │   ├── orders.reducer.spec.ts
│   │   │   │   └── orders.selectors.spec.ts
│   │   │   └── pages/
│   │   │       ├── order-tracking/
│   │   │       │   ├── order-tracking.page.ts
│   │   │       │   └── order-tracking.page.spec.ts
│   │   └── queue-management/
│   │       ├── components/
│   │       │   ├── queue-dashboard/
│   │       │   │   ├── queue-dashboard.component.ts
│   │       │   │   ├── queue-dashboard.component.spec.ts
│   │       │   │   └── queue-dashboard.component.harness.ts
│   │       ├── services/
│   │       │   ├── queue.service.ts
│   │       │   ├── queue.service.spec.ts
│   │       │   └── websocket.service.spec.ts
│   │       └── pages/
│   └── shared/
│       ├── components/
│       │   ├── order-item/
│       │   │   ├── order-item.component.spec.ts
│       │   │   └── order-item.component.harness.ts
│       ├── services/
│       │   ├── api.service.spec.ts
│       │   └── auth.service.spec.ts
│       └── utils/
│           ├── date.utils.spec.ts
│           ├── currency.utils.spec.ts
│           └── validation.utils.spec.ts
```

#### Backend Tests

```
apps/api/src/test/java/com/brewbean/api/
├── controllers/
│   ├── OrderControllerTest.java           # Unit tests
│   ├── OrderControllerIT.java             # Integration tests
│   ├── ProductControllerTest.java
│   ├── LocationControllerTest.java
│   └── AuthControllerTest.java
├── services/
│   ├── orders/
│   │   ├── OrderServiceTest.java
│   │   ├── OrderValidationServiceTest.java
│   │   └── OrderNotificationServiceTest.java
│   ├── queue/
│   │   ├── QueueManagementServiceTest.java
│   │   ├── QueueEstimationServiceTest.java
│   │   └── QueueRebalancingServiceTest.java
│   ├── payments/
│   │   └── PaymentServiceTest.java
│   └── auth/
│       ├── AuthServiceTest.java
│       └── JwtServiceTest.java
├── repositories/
│   ├── OrderRepositoryTest.java
│   ├── UserRepositoryTest.java
│   └── ProductRepositoryTest.java
├── integration/
│   ├── OrderFlowIT.java                   # Full order flow tests
│   ├── QueueManagementIT.java             # Queue system tests
│   ├── PaymentProcessingIT.java           # Payment integration tests
│   └── AuthenticationIT.java              # Auth flow tests
├── testcontainers/
│   ├── MongoTestContainer.java
│   ├── RedisTestContainer.java
│   └── TestContainerConfiguration.java
└── utils/
    ├── TestDataBuilder.java
    ├── MockFactory.java
    └── TestConstants.java
```

#### E2E Tests

```
tests/e2e/
├── customer-journey/
│   ├── order-placement.spec.ts           # Customer places order
│   ├── order-tracking.spec.ts            # Customer tracks order
│   ├── order-modification.spec.ts        # Customer modifies order
│   └── payment-flow.spec.ts              # Payment processing
├── staff-workflow/
│   ├── queue-management.spec.ts          # Staff manages queues
│   ├── order-processing.spec.ts          # Staff processes orders
│   ├── multi-location.spec.ts            # Multi-location scenarios
│   └── real-time-updates.spec.ts         # WebSocket functionality
├── admin-features/
│   ├── analytics.spec.ts                 # Analytics dashboard
│   ├── user-management.spec.ts           # User administration
│   └── location-management.spec.ts       # Location configuration
├── mobile-specific/
│   ├── offline-mode.spec.ts              # Offline functionality
│   ├── push-notifications.spec.ts        # Mobile notifications
│   └── device-integration.spec.ts        # Camera, geolocation
├── performance/
│   ├── load-testing.spec.ts              # Load testing scenarios
│   ├── stress-testing.spec.ts            # Stress testing
│   └── queue-capacity.spec.ts            # Queue performance
├── security/
│   ├── authentication.spec.ts            # Auth security
│   ├── authorization.spec.ts             # Role-based access
│   └── input-validation.spec.ts          # Security validation
├── fixtures/
│   ├── users.json                        # Test user data
│   ├── orders.json                       # Test order data
│   ├── products.json                     # Test product data
│   └── locations.json                    # Test location data
├── page-objects/
│   ├── customer/
│   │   ├── order-placement.page.ts
│   │   ├── order-tracking.page.ts
│   │   └── payment.page.ts
│   ├── staff/
│   │   ├── queue-dashboard.page.ts
│   │   ├── order-management.page.ts
│   │   └── location-settings.page.ts
│   └── admin/
│       ├── analytics.page.ts
│       └── user-management.page.ts
└── playwright.config.ts
```

## Coding Standards

Defining MINIMAL but CRITICAL standards for AI agents developing the dual-queue coffee ordering system.

### Critical Fullstack Rules

- **Type Sharing:** Always define types in packages/shared and import from there - never duplicate interfaces between frontend and backend
- **API Calls:** Never make direct HTTP calls - use the service layer (ApiService for frontend, repository pattern for backend)
- **Environment Variables:** Access only through config objects, never process.env directly - use Angular environment files and Spring @Value annotations
- **Error Handling:** All API routes must use the standard error handler - return ApiError format consistently across all endpoints
- **State Updates:** Never mutate state directly - use proper state management patterns (NgRx signals for frontend, immutable updates for backend)
- **Authentication:** Always validate JWT tokens in middleware - never trust client-side authentication status
- **Queue Operations:** Use Azure Service Bus for all queue operations - never implement custom queue logic
- **Database Access:** Use repository pattern exclusively - no direct MongoDB operations in controllers or components
- **Real-time Updates:** Use WebSocket service for live updates - avoid polling for queue status or order changes
- **Payment Processing:** Use Stripe SDK methods only - never handle raw payment data in application code
- **File Uploads:** Validate file types and sizes server-side - never trust client-side validation alone
- **Logging:** Use structured logging with correlation IDs - include orderId, userId, and locationId in all order-related logs
- **Cache Keys:** Use consistent naming pattern: {entity}:{id}:{field} - example: "order:123:status"
- **Mobile Builds:** Always sync Capacitor after dependency changes - run ionic capacitor sync before builds

### Naming Conventions

| Element | Frontend | Backend | Example |
|---------|----------|---------|---------|
| Components | PascalCase | - | `OrderListComponent.tsx` |
| Hooks | camelCase with 'use' | - | `useOrderTracking.ts` |
| Services | PascalCase + Service | PascalCase + Service | `OrdersService.ts` / `OrderService.java` |
| API Routes | - | kebab-case | `/api/v1/order-history` |
| Database Tables | - | snake_case | `user_orders` |
| Constants | SCREAMING_SNAKE_CASE | SCREAMING_SNAKE_CASE | `MAX_ORDER_ITEMS` |
| Environment Variables | SCREAMING_SNAKE_CASE | SCREAMING_SNAKE_CASE | `STRIPE_SECRET_KEY` |
| Event Names | kebab-case | camelCase | `order-status-changed` / `orderStatusChanged` |
| Queue Names | kebab-case | kebab-case | `online-orders-queue` |

## Error Handling Strategy

Defining unified error handling across frontend and backend for the dual-queue coffee ordering system.

### Error Flow

```mermaid
sequenceDiagram
    participant Client as Client App
    participant API as Spring Boot API
    participant DB as MongoDB
    participant Queue as Service Bus
    participant Payment as Stripe API

    Client->>API: POST /orders (invalid data)
    API->>API: Validation Error
    API->>Client: 400 + Structured Error

    Client->>API: POST /orders (valid data)
    API->>DB: Save order
    DB--xAPI: Database Error
    API->>API: Log error + Generate ID
    API->>Client: 500 + Structured Error

    Client->>API: POST /orders (valid data)
    API->>DB: Save order successfully
    API->>Queue: Add to queue
    Queue--xAPI: Service Bus Error
    API->>API: Mark order for retry
    API->>Client: 201 + Order (with warning)

    Client->>API: POST /orders (valid data)
    API->>Payment: Process payment
    Payment--xAPI: Payment declined
    API->>API: Log payment failure
    API->>Client: 402 + Payment Error

    Note over Client: Frontend Error Handler
    Client->>Client: Show user-friendly message
    Client->>Client: Log error for analytics
    Client->>Client: Retry logic for transient errors
```

### Error Response Format

```typescript
// packages/shared/src/types/api.types.ts
export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
    timestamp: string;
    requestId: string;
    retryable?: boolean;
    retryAfter?: number; // seconds
  };
}

export interface ValidationError extends ApiError {
  error: ApiError['error'] & {
    code: 'VALIDATION_ERROR';
    details: {
      field: string;
      value: any;
      constraint: string;
      message: string;
    }[];
  };
}

export interface BusinessLogicError extends ApiError {
  error: ApiError['error'] & {
    code: 'BUSINESS_LOGIC_ERROR';
    details: {
      rule: string;
      context: Record<string, any>;
    };
  };
}

// Standard error codes
export enum ErrorCode {
  // Client Errors (4xx)
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',
  RATE_LIMITED = 'RATE_LIMITED',
  PAYMENT_REQUIRED = 'PAYMENT_REQUIRED',

  // Business Logic Errors
  ORDER_NOT_FOUND = 'ORDER_NOT_FOUND',
  LOCATION_CLOSED = 'LOCATION_CLOSED',
  PRODUCT_UNAVAILABLE = 'PRODUCT_UNAVAILABLE',
  QUEUE_CAPACITY_EXCEEDED = 'QUEUE_CAPACITY_EXCEEDED',
  INVALID_ORDER_STATUS_TRANSITION = 'INVALID_ORDER_STATUS_TRANSITION',
  PAYMENT_FAILED = 'PAYMENT_FAILED',
  INSUFFICIENT_INVENTORY = 'INSUFFICIENT_INVENTORY',

  // Server Errors (5xx)
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  DATABASE_ERROR = 'DATABASE_ERROR',
  EXTERNAL_SERVICE_ERROR = 'EXTERNAL_SERVICE_ERROR',
  QUEUE_SERVICE_ERROR = 'QUEUE_SERVICE_ERROR',

  // Network Errors
  NETWORK_ERROR = 'NETWORK_ERROR',
  TIMEOUT_ERROR = 'TIMEOUT_ERROR',
  OFFLINE_ERROR = 'OFFLINE_ERROR'
}
```

## Monitoring and Observability

Defining monitoring strategy for the fullstack dual-queue coffee ordering application.

### Monitoring Stack

- **Frontend Monitoring:** Azure Application Insights with real-time user analytics and performance tracking
- **Backend Monitoring:** Azure Application Insights with custom metrics, distributed tracing, and dependency tracking
- **Error Tracking:** Integrated Azure Application Insights error logging with correlation across frontend and backend
- **Performance Monitoring:** Azure Monitor with custom dashboards for queue performance, order throughput, and response times

### Key Metrics

#### Frontend Metrics

**Core Web Vitals:**
- **Largest Contentful Paint (LCP):** Target < 2.5 seconds for order placement page
- **First Input Delay (FID):** Target < 100ms for interactive elements
- **Cumulative Layout Shift (CLS):** Target < 0.1 for stable UI during order process
- **Time to Interactive (TTI):** Target < 3 seconds for mobile app startup

**JavaScript Errors:**
- **Error rate:** Track JavaScript exceptions and unhandled promise rejections
- **Error impact:** Correlate errors with user actions and order completion rates
- **Browser compatibility:** Monitor error patterns across different browsers and devices
- **Performance degradation:** Track correlation between errors and page load times

**API Response Times:**
- **Order creation API:** Target < 500ms for 95th percentile
- **Product catalog API:** Target < 200ms with caching
- **Queue status API:** Target < 100ms for real-time updates
- **Payment processing API:** Track Stripe integration performance

**User Interactions:**
- **Order completion rate:** Percentage of started orders that complete payment
- **Cart abandonment rate:** Track where users drop off in order flow
- **Queue interaction patterns:** Monitor staff efficiency in queue management
- **Mobile app engagement:** Track daily/monthly active users and session duration

#### Backend Metrics

**Request Rate:**
- **Orders per minute:** Track order volume across all locations and queue types
- **Peak hour performance:** Monitor system behavior during morning/lunch rushes
- **Location-specific load:** Track request distribution across 5 coffee shop locations
- **API endpoint utilization:** Identify most heavily used endpoints for optimization

**Error Rate:**
- **HTTP error rates:** Track 4xx and 5xx responses by endpoint and user type
- **Business logic errors:** Monitor queue capacity exceeded, payment failures, inventory issues
- **External service errors:** Track Stripe, Azure Service Bus, and MongoDB connection failures
- **Cascade failure detection:** Monitor error propagation across microservices

**Response Time:**
- **API endpoint latency:** 95th percentile response times for all endpoints
- **Database query performance:** Track MongoDB aggregation and query execution times
- **Queue processing time:** Monitor time from order creation to queue placement
- **Payment processing latency:** Track Stripe payment confirmation times

**Database Query Performance:**
- **Query execution time:** Monitor slow queries (>100ms) for optimization
- **Connection pool utilization:** Track MongoDB connection usage and bottlenecks
- **Index effectiveness:** Monitor query plans and index hit rates
- **Document size impact:** Track performance correlation with order complexity

## Checklist Results Report

### Architecture Validation Summary

**✅ Architecture Completeness**
- All 19 required sections completed with comprehensive detail
- Technology stack selections finalized and documented
- Data models, API specifications, and database schemas defined
- Frontend and backend architectures fully specified
- Development, deployment, and operational procedures documented

**✅ Business Requirements Alignment**
- Dual-queue system architecture addresses core PRD goal of reducing wait times from 8 minutes to <3 minutes
- Multi-location support designed for current 5 locations with expansion capability
- Real-time order tracking and staff coordination capabilities defined
- Customer loyalty and engagement features integrated throughout system design

**✅ Technical Standards Compliance**
- Angular 20 with latest signal-based reactivity patterns
- Spring Boot 3.2.x with Java 21 LTS for enterprise-grade backend
- Azure cloud-native architecture with proper service integration
- MongoDB document schema optimized for dual-queue operations
- Comprehensive security implementation across all layers

**✅ Implementation Readiness**
- Critical coding standards defined for AI development teams
- Repository structure and development workflow specified
- CI/CD pipeline configuration provided for Azure deployment
- Testing strategy covers unit, integration, and E2E testing requirements
- Monitoring and observability framework established

**✅ Operational Excellence**
- Error handling strategy unified across frontend and backend
- Performance optimization targets defined and measurable
- Security requirements specified with implementation details
- Deployment architecture supports staging and production environments
- Documentation structure supports team collaboration and maintenance

### Key Architecture Decisions Validated

1. **Platform Choice: Azure Full Stack** - Provides enterprise-grade capabilities needed for 5-location scaling with excellent Spring Boot ecosystem integration

2. **Technology Stack: Angular 20 + Spring Boot** - Modern, enterprise-ready combination with strong TypeScript integration and proven scalability

3. **Database Design: MongoDB with Dual-Queue Optimization** - Document-based schema provides flexibility for evolving order structures while supporting efficient queue operations

4. **Repository Structure: Monorepo with Shared Packages** - Enables consistent type sharing and atomic commits across frontend/backend while maintaining clear boundaries

5. **Security Architecture: JWT + Azure AD B2C** - Enterprise-grade authentication with role-based access control suitable for multi-location operations

### Recommended Next Steps

1. **Infrastructure Setup** - Deploy Azure resources using provided ARM templates
2. **Development Environment** - Execute setup scripts for local development environment
3. **Core Implementation** - Begin with shared type definitions and basic API endpoints
4. **Progressive Development** - Implement customer order flow first, then staff interfaces, then advanced features
5. **Testing Integration** - Establish CI/CD pipeline with comprehensive testing at each development milestone

**Architecture Status: ✅ COMPLETE AND VALIDATED**

The Brew & Bean Coffee Co. fullstack architecture is comprehensive, technically sound, and ready for implementation by AI development teams.