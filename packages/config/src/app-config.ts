export interface AppConfig {
  api: {
    baseUrl: string;
    timeout: number;
    retryAttempts: number;
  };
  auth: {
    azureB2C: {
      tenantId: string;
      clientId: string;
      signUpSignInPolicyId: string;
      redirectUri: string;
    };
  };
  payment: {
    stripe: {
      publicKey: string;
    };
  };
  features: {
    enableLoyaltyProgram: boolean;
    enablePushNotifications: boolean;
    enableLocationServices: boolean;
  };
  app: {
    name: string;
    version: string;
    environment: 'development' | 'staging' | 'production';
  };
}

export const DEFAULT_CONFIG: Partial<AppConfig> = {
  api: {
    baseUrl: '',
    timeout: 30000,
    retryAttempts: 3,
  },
  features: {
    enableLoyaltyProgram: true,
    enablePushNotifications: true,
    enableLocationServices: true,
  },
  app: {
    name: 'Brew Bean Coffee',
    version: '1.0.0',
    environment: 'development',
  },
};