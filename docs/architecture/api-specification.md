# API Specification

Based on the REST API choice from the Tech Stack and the data models defined above, I'm creating a comprehensive OpenAPI 3.0 specification for the Brew & Bean Coffee Co. dual-queue system.

## REST API Specification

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
