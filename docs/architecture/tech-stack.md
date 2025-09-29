# Tech Stack

This is the **DEFINITIVE technology selection** for the entire project - the single source of truth that all development must follow.

## Technology Stack Table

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

## Additional Technology Considerations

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
