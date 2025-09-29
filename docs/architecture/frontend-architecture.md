# Frontend Architecture

Defining frontend-specific architecture details based on Angular 20, Ionic 8, and the dual-queue requirements.

## Component Architecture

### Component Organization

```
src/
├── app/
│   ├── core/                          # Singleton services and guards
│   │   ├── auth/
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.guard.ts
│   │   │   └── role.guard.ts
│   │   ├── api/
│   │   │   ├── api.service.ts
│   │   │   └── interceptors/
│   │   └── queue/
│   │       ├── queue.service.ts
│   │       └── websocket.service.ts
│   ├── shared/                        # Shared components and utilities
│   │   ├── components/
│   │   │   ├── order-item/
│   │   │   ├── queue-status/
│   │   │   ├── product-card/
│   │   │   └── loading-spinner/
│   │   ├── pipes/
│   │   │   ├── currency.pipe.ts
│   │   │   └── time-estimate.pipe.ts
│   │   └── utils/
│   ├── features/                      # Feature modules
│   │   ├── orders/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   └── store/
│   │   ├── products/
│   │   ├── locations/
│   │   └── dashboard/ (staff only)
│   └── layouts/                       # Layout components
│       ├── customer-layout/
│       ├── staff-layout/
│       └── public-layout/
```

## State Management Architecture

### State Structure

```typescript
// store/app.state.ts
import { User, Order, Product, Location, QueueStatus } from '@packages/shared/types';

export interface AppState {
  auth: AuthState;
  orders: OrdersState;
  products: ProductsState;
  locations: LocationsState;
  queue: QueueState;
  ui: UIState;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface OrdersState {
  entities: { [id: string]: Order };
  userOrders: string[];
  locationOrders: { [locationId: string]: string[] };
  currentOrder: string | null;
  loading: boolean;
  error: string | null;
}

export interface ProductsState {
  entities: { [id: string]: Product };
  byCategory: { [category: string]: string[] };
  byLocation: { [locationId: string]: string[] };
  loading: boolean;
  error: string | null;
}

export interface LocationsState {
  entities: { [id: string]: Location };
  currentLocation: string | null;
  nearbyLocations: string[];
  loading: boolean;
  error: string | null;
}

export interface QueueState {
  statusByLocation: { [locationId: string]: QueueStatus };
  realTimeUpdates: boolean;
  lastUpdated: Date | null;
}

export interface UIState {
  theme: 'light' | 'dark';
  sidenavOpen: boolean;
  activeTab: string;
  notifications: Notification[];
}
```

## Routing Architecture

### Route Organization

```
/
├── public/                            # Public routes (no auth required)
│   ├── locations                      # Location finder
│   ├── menu/:locationId               # Public menu viewing
│   └── login                          # Authentication
├── customer/                          # Customer-only routes
│   ├── dashboard                      # Order history and status
│   ├── order/                         # Order management
│   │   ├── location                   # Location selection
│   │   ├── menu/:locationId           # Product selection
│   │   ├── cart                       # Order customization
│   │   ├── checkout                   # Payment processing
│   │   └── tracking/:orderId          # Order tracking
│   └── profile                        # User profile management
├── staff/                             # Staff-only routes (role guard)
│   ├── dashboard/:locationId          # Staff dashboard
│   ├── orders/                        # Order management
│   │   ├── queue                      # Dual-queue view
│   │   ├── history                    # Order history
│   │   └── details/:orderId           # Order details
│   └── location-settings              # Location configuration
└── admin/                             # Admin-only routes
    ├── analytics                      # Business analytics
    ├── locations                      # Location management
    ├── products                       # Product management
    └── users                          # User management
```

## Frontend Services Layer

### API Client Setup

```typescript
// core/api/api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, retry } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { ApiResponse, PaginatedResponse } from '@packages/shared/types';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  get<T>(endpoint: string, params?: Record<string, any>): Observable<T> {
    const httpParams = this.buildParams(params);

    return this.http.get<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, { params: httpParams })
      .pipe(
        retry(3),
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, data)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  patch<T>(endpoint: string, data: any): Observable<T> {
    return this.http.patch<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, data)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<ApiResponse<T>>(`${this.baseUrl}${endpoint}`)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  private buildParams(params?: Record<string, any>): HttpParams {
    let httpParams = new HttpParams();

    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key].toString());
        }
      });
    }

    return httpParams;
  }

  private handleError = (error: any) => {
    console.error('API Error:', error);

    // Extract meaningful error message
    let errorMessage = 'An unexpected error occurred';

    if (error.error?.error?.message) {
      errorMessage = error.error.error.message;
    } else if (error.message) {
      errorMessage = error.message;
    }

    return throwError(() => new Error(errorMessage));
  };
}
```
