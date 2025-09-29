# Coding Standards

Defining MINIMAL but CRITICAL standards for AI agents developing the dual-queue coffee ordering system.

## Critical Fullstack Rules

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

## Naming Conventions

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
