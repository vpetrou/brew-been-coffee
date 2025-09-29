export const environment = {
  production: false,
  apiUrl: 'https://api-staging.brewbeancoffee.com/api/v1',
  wsUrl: 'wss://api-staging.brewbeancoffee.com/ws',
  azureB2C: {
    tenantId: 'staging-tenant-id',
    clientId: 'staging-client-id',
    signUpSignInPolicy: 'B2C_1_SignUpSignIn',
    redirectUri: 'https://staging.brewbeancoffee.com'
  },
  stripe: {
    publishableKey: 'pk_test_staging_key'
  },
  features: {
    enableAnalytics: true,
    enablePushNotifications: false,
    enableOfflineMode: true
  }
};