# Brew Bean Coffee - Digital Transformation Platform

A comprehensive digital transformation platform for coffee shop operations featuring a dual-queue ordering system with Angular 20+ web application, Ionic 8+ mobile application, and Spring Boot 3.2+ API.

## 🏗️ Architecture Overview

This monorepo contains three main applications and shared packages:

### Applications
- **Web App** (`apps/web`) - Angular 20+ customer and staff web interface
- **Mobile App** (`apps/mobile`) - Ionic 8+ customer mobile application
- **API** (`apps/api`) - Spring Boot 3.2+ REST API with PostgreSQL

### Shared Packages
- **@brew-bean/shared** - TypeScript types and interfaces
- **@brew-bean/ui** - Shared Angular/Ionic UI components
- **@brew-bean/config** - Configuration utilities and validation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm 9+
- Java 17+ (or Maven wrapper will handle this)
- Docker (optional, for database)

### Development Setup

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd brew-bean-coffee
   npm install
   ```

2. **Environment configuration:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration values
   ```

3. **Start development environment:**
   ```bash
   npm run dev
   ```

   This will start:
   - API server on http://localhost:8080
   - Web application on http://localhost:4200
   - Mobile application on http://localhost:8100

4. **Access applications:**
   - 📱 Mobile App: http://localhost:8100
   - 🌐 Web App: http://localhost:4200
   - 🔧 API: http://localhost:8080/api
   - 📊 H2 Console: http://localhost:8080/api/h2-console

## 📁 Project Structure

```
brew-bean-coffee/
├── apps/
│   ├── web/                    # Angular 20+ web application
│   ├── mobile/                 # Ionic 8+ mobile application
│   └── api/                    # Spring Boot 3.2+ API
├── packages/
│   ├── shared/                 # TypeScript types and utilities
│   ├── ui/                     # Shared UI components
│   └── config/                 # Configuration utilities
├── scripts/
│   └── dev/                    # Development scripts
├── docker-compose.dev.yml      # Development database services
└── package.json                # Monorepo configuration
```

## 🛠️ Development

### Available Scripts

```bash
# Start all development services
npm run dev

# Build all applications and packages
npm run build

# Run tests across all packages
npm run test

# Lint all code
npm run lint

# Format all code
npm run format
```

### Individual Application Scripts

**Web Application:**
```bash
cd apps/web
npm start          # Development server
npm run build      # Production build
npm test           # Run tests
```

**Mobile Application:**
```bash
cd apps/mobile
npm start          # Development server
npm run build      # Production build
ionic serve        # Ionic dev server
```

**API:**
```bash
cd apps/api
./mvnw spring-boot:run  # Start development server
./mvnw clean package    # Build application
./mvnw test             # Run tests
```

## 🗃️ Database

The application uses H2 in-memory database for development by default. For a persistent database:

1. **Start PostgreSQL with Docker:**
   ```bash
   docker-compose -f docker-compose.dev.yml up -d
   ```

2. **Update application configuration:**
   ```yaml
   # apps/api/src/main/resources/application-dev.yml
   spring:
     datasource:
       url: jdbc:postgresql://localhost:5432/brewbean_dev
       username: brewbean
       password: brewbean_dev_pass
   ```

## 🔧 Configuration

### Environment Variables

See `.env.example` for all available configuration options:

- **Database**: PostgreSQL connection settings
- **Authentication**: Azure B2C configuration
- **Payment**: Stripe integration settings
- **CORS**: Cross-origin request settings
- **Features**: Feature flag toggles

### Application Profiles

**API Profiles:**
- `dev` - Development with H2 database
- `staging` - Staging environment with PostgreSQL
- `prod` - Production environment

**Frontend Environments:**
- `development` - Local development
- `staging` - Staging deployment
- `production` - Production deployment

## 🏢 Technology Stack

### Frontend
- **Angular 20+** with Angular Material 18+
- **Ionic 8+** with Capacitor 6+
- **TypeScript 5+** with strict typing
- **NgRx 18+** for state management
- **RxJS 7+** for reactive programming

### Backend
- **Spring Boot 3.2+** with Java 17+
- **Spring Security** with OAuth2/JWT
- **Spring Data JPA** with PostgreSQL
- **Maven 3.9+** build system
- **OpenAPI 3** documentation

### Development
- **npm workspaces** for monorepo management
- **ESLint + Prettier** for code quality
- **Husky** for Git hooks
- **Docker** for development services

## 🎯 Features

### Core Functionality
- Dual-queue ordering system (online + walk-in)
- Real-time order tracking and notifications
- Staff management with role-based access
- Inventory and menu management
- Customer loyalty program

### Technical Features
- Responsive design for all screen sizes
- Offline capability with progressive enhancement
- Real-time updates with WebSocket integration
- Comprehensive error handling and logging
- Automated testing and deployment pipelines

## 📖 Documentation

- [API Documentation](http://localhost:8080/swagger-ui.html) (when running)
- [Web App Guide](./apps/web/README.md)
- [Mobile App Guide](./apps/mobile/README.md)
- [API Guide](./apps/api/README.md)

## 🤝 Contributing

1. Follow the established coding standards
2. Write tests for new features
3. Update documentation as needed
4. Use conventional commit messages
5. Ensure all checks pass before submitting

## 📄 License

This project is proprietary software for Brew Bean Coffee Co.

---

For questions or support, please contact the development team.