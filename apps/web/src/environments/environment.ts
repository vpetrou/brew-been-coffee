export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/v1',
  wsUrl: 'ws://localhost:8080/ws',
  azureB2C: {
    tenantId: 'development-tenant-id',
    clientId: 'development-client-id',
    signUpSignInPolicy: 'B2C_1_SignUpSignIn',
    redirectUri: 'http://localhost:4200'
  },
  stripe: {
    publishableKey: 'pk_test_development_key'
  },
  features: {
    enableAnalytics: false,
    enablePushNotifications: false,
    enableOfflineMode: true
  }
};