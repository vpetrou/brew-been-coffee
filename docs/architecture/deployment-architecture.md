# Deployment Architecture

Defining deployment strategy based on the Azure platform choice for the dual-queue coffee ordering system.

## Deployment Strategy

**Frontend Deployment:**
- **Platform:** Azure Static Web Apps with Azure CDN
- **Build Command:** `ng build --configuration=production`
- **Output Directory:** `apps/web/dist/web`
- **CDN/Edge:** Azure CDN with global edge locations for optimal performance

**Backend Deployment:**
- **Platform:** Azure App Service (Linux containers)
- **Build Command:** `./gradlew bootJar`
- **Deployment Method:** Docker container deployment with Azure Container Registry
- **Auto-scaling:** Horizontal scaling based on CPU and memory metrics

**Mobile App Deployment:**
- **Platform:** App Store (iOS) and Google Play Store (Android)
- **Build Process:** Capacitor native builds with CI/CD automation
- **Distribution:** Progressive deployment with staged rollouts

**Database Deployment:**
- **Platform:** Azure Cosmos DB with MongoDB API
- **Scaling:** Automatic scaling based on Request Units (RU/s)
- **Backup:** Point-in-time restore with 30-day retention

## Environments

| Environment | Frontend URL | Backend URL | Purpose |
|-------------|--------------|-------------|---------|
| Development | http://localhost:4200 | http://localhost:8080 | Local development |
| Staging | https://staging.brewbeancoffee.com | https://api-staging.brewbeancoffee.com | Pre-production testing |
| Production | https://brewbeancoffee.com | https://api.brewbeancoffee.com | Live environment |
