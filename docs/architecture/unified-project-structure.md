# Unified Project Structure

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
