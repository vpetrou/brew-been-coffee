# Core Workflows

Illustrating the key system workflows that demonstrate the dual-queue architecture and component interactions.

## Customer Online Order Workflow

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

## Walk-in Customer Workflow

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
