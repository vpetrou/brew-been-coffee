# Components

Based on the architectural patterns, tech stack, and data models, I'm defining the major logical components across the fullstack system with clear boundaries and interfaces.

## Frontend Components

### Customer Mobile App (Ionic)

**Responsibility:** Provides customer-facing mobile ordering experience with real-time order tracking and loyalty features

**Key Interfaces:**
- Order placement and customization interface
- Real-time order status tracking
- Location selection and queue monitoring
- User authentication and profile management

**Dependencies:** API Client Service, Authentication Service, Push Notification Service

**Technology Stack:** Angular 20, Ionic 8, Capacitor 6, NgRx for state management, Angular Material components

### Staff Touchscreen Interface (Angular PWA)

**Responsibility:** Enables baristas to manage dual-queue orders with touch-optimized workflow for kitchen operations

**Key Interfaces:**
- Dual-queue order dashboard (online vs walk-in)
- Order status management (confirmed → in_progress → ready)
- Queue length monitoring and time estimation
- Product availability management

**Dependencies:** API Client Service, Authentication Service, Real-time WebSocket Service

**Technology Stack:** Angular 20 PWA, Angular Material with touch-optimized components, NgRx for real-time state synchronization

### Web Management Dashboard (Angular)

**Responsibility:** Provides managers and admins with analytics, reporting, and system configuration capabilities

**Key Interfaces:**
- Multi-location performance analytics
- Staff management and scheduling
- Product and menu configuration
- Customer feedback and loyalty analytics

**Dependencies:** API Client Service, Authentication Service, Reporting Service

**Technology Stack:** Angular 20, Angular Material with data visualization components, NgRx for complex state management

## Backend Components

### Authentication Service

**Responsibility:** Handles user authentication, authorization, and session management across all client applications

**Key Interfaces:**
- JWT token generation and validation
- Role-based access control (RBAC)
- Azure AD B2C integration
- Password reset and account management

**Dependencies:** Azure AD B2C, User Repository, Redis Cache

**Technology Stack:** Spring Boot Security, JWT, Azure AD B2C SDK, Redis for session storage

### Order Management Service

**Responsibility:** Core business logic for dual-queue order processing, status tracking, and workflow orchestration

**Key Interfaces:**
- Order creation and validation
- Queue routing (online vs walk-in)
- Order status lifecycle management
- Real-time order updates via WebSocket

**Dependencies:** Queue Service, Payment Service, Notification Service, Order Repository

**Technology Stack:** Spring Boot, Azure Service Bus integration, WebSocket support, MongoDB repositories

### Queue Management Service

**Responsibility:** Manages dual-queue operations with real-time wait time calculations and load balancing

**Key Interfaces:**
- Queue length tracking and estimation
- Wait time calculation algorithms
- Queue rebalancing for optimal throughput
- Real-time queue status broadcasting

**Dependencies:** Azure Service Bus, Order Management Service, Analytics Service

**Technology Stack:** Spring Boot, Azure Service Bus, WebSocket for real-time updates, Redis for queue state caching

### Payment Processing Service

**Responsibility:** Handles secure payment processing, refunds, and payment status management

**Key Interfaces:**
- Stripe payment processing integration
- Payment authorization and capture
- Refund processing
- Payment status webhooks

**Dependencies:** Stripe API, Order Management Service, Notification Service

**Technology Stack:** Spring Boot, Stripe Java SDK, webhook handling, secure credential management

### Notification Service

**Responsibility:** Manages multi-channel customer notifications (push, SMS, email) for order updates

**Key Interfaces:**
- Push notification delivery (mobile apps)
- SMS notifications via Azure Communication Services
- Email notifications for receipts and updates
- Real-time WebSocket notifications (staff interface)

**Dependencies:** Azure Notification Hubs, Azure Communication Services, Order Management Service

**Technology Stack:** Spring Boot, Azure Notification Hubs, Azure Communication Services, WebSocket support

## Shared Components

### API Gateway & Load Balancer

**Responsibility:** Single entry point for all API requests with authentication, rate limiting, and request routing

**Key Interfaces:**
- Request authentication and authorization
- Rate limiting and DDoS protection
- Request routing to appropriate services
- API versioning and deprecation management

**Dependencies:** Authentication Service, Azure Application Gateway

**Technology Stack:** Azure Application Gateway, Spring Boot filters, API versioning strategies

### Data Access Layer

**Responsibility:** Abstracts database operations with repository patterns and data consistency management

**Key Interfaces:**
- MongoDB repository implementations
- Data validation and sanitization
- Transaction management for critical operations
- Database connection pooling and optimization

**Dependencies:** Azure Cosmos DB (MongoDB API), Redis Cache

**Technology Stack:** Spring Data MongoDB, connection pooling, validation annotations, caching strategies

## Component Diagrams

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
