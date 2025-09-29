# Development Workflow

Defining the development setup and workflow for the fullstack dual-queue coffee ordering application.

## Local Development Setup

### Prerequisites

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

### Initial Setup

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

### Development Commands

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

## Environment Configuration

### Required Environment Variables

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
