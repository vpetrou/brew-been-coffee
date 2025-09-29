export const environment = {
  production: true,
  apiUrl: 'https://api.brewbeancoffee.com/api/v1',
  wsUrl: 'wss://api.brewbeancoffee.com/ws',
  azureB2C: {
    tenantId: 'production-tenant-id',
    clientId: 'production-client-id',
    signUpSignInPolicy: 'B2C_1_SignUpSignIn',
    redirectUri: 'https://brewbeancoffee.com'
  },
  stripe: {
    publishableKey: 'pk_live_production_key'
  },
  features: {
    enableAnalytics: true,
    enablePushNotifications: true,
    enableOfflineMode: true
  }
};