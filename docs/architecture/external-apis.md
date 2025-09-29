# External APIs

Based on the PRD requirements and component design, I've identified several external service integrations required for the dual-queue coffee ordering system.

## Stripe Payment API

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

## Azure Active Directory B2C API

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

## Azure Notification Hubs API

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

## Azure Communication Services API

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

## Azure Service Bus API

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

## Azure Cosmos DB MongoDB API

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
