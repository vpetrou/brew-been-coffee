# Security and Performance

Defining security and performance considerations for the fullstack dual-queue coffee ordering application.

## Security Requirements

### Frontend Security

**CSP Headers:**
```
Content-Security-Policy: default-src 'self';
script-src 'self' 'unsafe-inline' https://js.stripe.com https://checkout.stripe.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
img-src 'self' data: https://*.brewbeancoffee.com https://cdn.brewbeancoffee.com;
connect-src 'self' https://api.brewbeancoffee.com wss://api.brewbeancoffee.com https://api.stripe.com;
frame-src https://checkout.stripe.com https://js.stripe.com;
```

**XSS Prevention:**
- Angular's built-in XSS protection with DomSanitizer for dynamic content
- Input validation on all user-generated content (order notes, profile information)
- Output encoding for special characters in customer names and pickup instructions

**Secure Storage:**
- JWT tokens stored in httpOnly cookies for web applications
- Ionic Secure Storage for mobile token persistence
- No sensitive data stored in localStorage or sessionStorage
- Automatic token refresh with sliding expiration

### Backend Security

**Input Validation:**
- Bean Validation (JSR-303) annotations on all DTOs and request objects
- Custom validators for business rules (order quantity limits, price validation)
- SQL injection prevention through parameterized queries and Spring Data abstractions
- File upload restrictions (size limits, allowed MIME types, virus scanning)

**Rate Limiting:**
```yaml
# Application rate limiting configuration
rate-limiting:
  global:
    requests-per-minute: 1000
    burst-capacity: 1500
  endpoints:
    /api/v1/auth/login:
      requests-per-minute: 10
      burst-capacity: 15
    /api/v1/orders:
      requests-per-minute: 60
      burst-capacity: 100
    /api/v1/products:
      requests-per-minute: 200
      burst-capacity: 300
  by-user:
    requests-per-minute: 100
    burst-capacity: 150
```

**CORS Policy:**
```java
@CrossOrigin(
    origins = {
        "https://brewbeancoffee.com",
        "https://staging.brewbeancoffee.com",
        "capacitor://localhost",
        "ionic://localhost"
    },
    allowedHeaders = {"Authorization", "Content-Type", "X-Requested-With"},
    methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.PATCH, RequestMethod.DELETE},
    allowCredentials = true,
    maxAge = 3600
)
```

### Authentication Security

**Token Storage:**
- JWT access tokens with 15-minute expiration
- Refresh tokens with 7-day expiration, stored in httpOnly cookies
- Token rotation on refresh to prevent replay attacks
- Secure flag and SameSite=Strict for production cookies

**Session Management:**
- Stateless JWT-based authentication with distributed cache validation
- Concurrent session limits (max 3 active sessions per user)
- Session invalidation on password change or suspicious activity
- Device fingerprinting for anomaly detection

**Password Policy:**
- Minimum 8 characters with complexity requirements
- bcrypt hashing with cost factor 12
- Password history prevention (last 5 passwords)
- Account lockout after 5 failed attempts with exponential backoff

## Performance Optimization

### Frontend Performance

**Bundle Size Target:**
- Initial bundle size < 250KB (gzipped)
- Lazy-loaded feature modules to reduce initial load
- Tree shaking and dead code elimination
- Dynamic imports for rarely used functionality

**Loading Strategy:**
```typescript
// Lazy loading with preloading strategy
const routes: Routes = [
  {
    path: 'orders',
    loadChildren: () => import('./features/orders/orders.module').then(m => m.OrdersModule),
    data: { preload: true }
  },
  {
    path: 'analytics',
    loadChildren: () => import('./features/analytics/analytics.module').then(m => m.AnalyticsModule),
    data: { preload: false } // Load on demand only
  }
];

// Custom preloading strategy
export class SelectivePreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<any>): Observable<any> {
    return route.data && route.data['preload'] ? load() : of(null);
  }
}
```

**Caching Strategy:**
- Service Worker caching for static assets (24-hour TTL)
- HTTP interceptor caching for product and location data (5-minute TTL)
- IndexedDB storage for offline order drafts
- Image optimization with WebP format and responsive sizing

### Backend Performance

**Response Time Target:**
- API response time < 200ms for 95th percentile
- Database queries optimized with compound indexes
- Connection pooling with HikariCP (max 20 connections)
- Async processing for non-critical operations (notifications, analytics)

**Database Optimization:**
```javascript
// Optimized compound indexes for common queries
db.orders.createIndex({
  "locationId": 1,
  "status": 1,
  "queueType": 1,
  "createdAt": -1
});

db.orders.createIndex({
  "userId": 1,
  "createdAt": -1
});

db.products.createIndex({
  "category": 1,
  "isGloballyAvailable": 1
});

// Aggregation pipeline optimization
db.orders.aggregate([
  { $match: { "locationId": "loc_123", "createdAt": { $gte: startDate } } },
  { $group: {
      "_id": "$queueType",
      "totalOrders": { $sum: 1 },
      "avgWaitTime": { $avg: "$estimatedWaitTime" }
    }
  }
]);
```

**Caching Strategy:**
```java
// Redis caching configuration
@Configuration
@EnableCaching
public class CacheConfig {

    @Bean
    public CacheManager cacheManager(RedisConnectionFactory connectionFactory) {
        RedisCacheConfiguration config = RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(5))
            .serializeKeysWith(RedisSerializationContext.SerializationPair
                .fromSerializer(new StringRedisSerializer()))
            .serializeValuesWith(RedisSerializationContext.SerializationPair
                .fromSerializer(new GenericJackson2JsonRedisSerializer()));

        return RedisCacheManager.builder(connectionFactory)
            .cacheDefaults(config)
            .transactionAware()
            .build();
    }
}

// Cache implementation
@Service
public class ProductService {

    @Cacheable(value = "products", key = "#locationId")
    public List<Product> getProductsByLocation(String locationId) {
        return productRepository.findByLocationId(locationId);
    }

    @CacheEvict(value = "products", key = "#product.locationId")
    public Product updateProduct(Product product) {
        return productRepository.save(product);
    }
}
```
