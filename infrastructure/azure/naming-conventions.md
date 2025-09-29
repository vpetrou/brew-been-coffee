# Azure Naming Conventions

## Overview
This document defines the standardized naming conventions for all Azure resources in the BrewBean Coffee dual-queue ordering system, optimized for Azure Free Tier usage.

## Naming Pattern
All resources follow the pattern: `{project}-{environment}-{service}-{type}`

## Naming Components

### Project Identifier
- **Value:** `brewbean`
- **Purpose:** Consistent project identifier across all resources

### Environment Identifiers
| Environment | Identifier | Purpose |
|-------------|------------|---------|
| Development | `dev` | Local development and testing |
| Staging | `staging` | Pre-production validation |
| Production | `prod` | Live production environment |

### Service Identifiers
| Service | Identifier | Purpose |
|---------|------------|---------|
| Web Application | `web` | Angular frontend application |
| API Service | `api` | Spring Boot backend service |
| Database | `db` | MongoDB/Cosmos DB storage |
| Storage | `storage` | Blob storage for assets |
| CDN | `cdn` | Content delivery network |
| Monitoring | `monitor` | Application insights |
| Security | `vault` | Key vault for secrets |

### Resource Type Abbreviations
| Azure Service | Abbreviation | Example |
|---------------|--------------|---------|
| Resource Group | `rg` | `brewbean-dev-rg` |
| App Service Plan | `asp` | `brewbean-dev-api-asp` |
| App Service | `app` | `brewbean-dev-api-app` |
| Static Web App | `swa` | `brewbean-dev-web-swa` |
| Cosmos DB | `cosmos` | `brewbean-dev-db-cosmos` |
| Storage Account | `sa` | `brewbeandevstgsa` (no hyphens) |
| CDN Profile | `cdn` | `brewbean-dev-cdn-profile` |
| Key Vault | `kv` | `brewbean-dev-vault-kv` |
| Application Insights | `ai` | `brewbean-dev-monitor-ai` |

## Azure Free Tier Optimizations

### Resource Consolidation Strategy
- **Single Resource Group per Environment:** Minimize management overhead
- **Shared App Service Plans:** Use single plan for multiple apps within Free Tier limits
- **Single Cosmos DB Account:** Use multiple databases instead of accounts
- **Single Storage Account:** Use containers for different purposes

### Location Strategy
- **Primary Region:** East US (best Free Tier availability)
- **Secondary Region:** Central US (backup for geo-redundancy when needed)
- **CDN:** Microsoft CDN (included in Free Tier)

### Naming Examples

#### Development Environment
```
Resource Group: brewbean-dev-rg
App Service Plan: brewbean-dev-shared-asp
API App Service: brewbean-dev-api-app
Web Static App: brewbean-dev-web-swa
Cosmos DB: brewbean-dev-db-cosmos
Storage Account: brewbeandevstgsa
Key Vault: brewbean-dev-vault-kv
Application Insights: brewbean-dev-monitor-ai
CDN Profile: brewbean-dev-cdn-profile
```

#### Production Environment
```
Resource Group: brewbean-prod-rg
App Service Plan: brewbean-prod-shared-asp
API App Service: brewbean-prod-api-app
Web Static App: brewbean-prod-web-swa
Cosmos DB: brewbean-prod-db-cosmos
Storage Account: brewbeanprodstgsa
Key Vault: brewbean-prod-vault-kv
Application Insights: brewbean-prod-monitor-ai
CDN Profile: brewbean-prod-cdn-profile
```

## Tagging Strategy

### Required Tags
All resources must include these tags:

| Tag Name | Purpose | Example Values |
|----------|---------|----------------|
| Project | Project identification | `BrewBeanCoffee` |
| Environment | Environment classification | `dev`, `staging`, `prod` |
| CostCenter | Cost allocation | `CoffeeShops` |
| Owner | Responsible team | `DevOps`, `Development` |
| Purpose | Resource purpose | `DualQueueOrderingSystem` |
| CreatedBy | Creation method | `ARM-Template`, `Manual` |
| CreatedDate | Creation timestamp | `2025-09-29` |

### Optional Tags
| Tag Name | Purpose | Example Values |
|----------|---------|----------------|
| Application | Specific app component | `Frontend`, `Backend`, `Database` |
| Version | Application version | `v1.0.0`, `v2.1.3` |
| Location | Coffee shop location | `Downtown`, `Airport`, `Mall` |
| Schedule | Auto-shutdown schedule | `BusinessHours`, `AlwaysOn` |

## Free Tier Considerations

### Resource Limits to Monitor
- **App Service:** 1 GB disk space, 1 GB RAM, 60 CPU minutes/day
- **Cosmos DB:** 1000 RU/s throughput, 25 GB storage
- **Storage:** 5 GB LRS hot storage
- **Application Insights:** 1 GB data ingestion/month
- **Key Vault:** 10,000 operations/month

### Cost Optimization Guidelines
1. Use shared App Service Plans across environments
2. Leverage Free Tier services before upgrading
3. Monitor usage with cost alerts
4. Use resource tags for cost tracking
5. Implement auto-shutdown for dev/staging resources

## Validation Rules

### Naming Validation
- Maximum length: 63 characters (Azure limit)
- Lowercase letters, numbers, and hyphens only
- Must start and end with alphanumeric character
- No consecutive hyphens

### Tag Validation
- Tag names: Maximum 512 characters
- Tag values: Maximum 256 characters
- Maximum 50 tags per resource
- Required tags must be present on all resources

## Implementation Notes

This naming convention is designed to:
1. Maximize Azure Free Tier benefits
2. Support 5 coffee shop locations efficiently
3. Enable clear cost tracking and management
4. Facilitate automated deployment and scaling
5. Maintain consistency across all environments