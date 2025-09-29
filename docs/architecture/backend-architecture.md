# Backend Architecture

Defining backend-specific architecture details for the Spring Boot-based dual-queue coffee ordering system.

## Service Architecture

### Controller/Route Organization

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

## Database Architecture

### Data Access Layer (Repository Pattern)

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

## Authentication and Authorization

### Auth Flow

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
