# Error Handling Strategy

Defining unified error handling across frontend and backend for the dual-queue coffee ordering system.

## Error Flow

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

## Error Response Format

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
