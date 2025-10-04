

// API Configuration for Backend Integration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.yourapp.com',
  VERSION: 'v1',
  TIMEOUT: 10000,
};

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    LOGOUT: '/api/v1/auth/logout',
    ME: '/api/v1/auth/me',
  },
  
  // Products
  PRODUCTS: {
    LIST: '/api/v1/products',
    DETAIL: '/api/v1/products/{id}',
    CREATE: '/api/v1/products',
    UPDATE: '/api/v1/products/{id}',
    DELETE: '/api/v1/products/{id}',
  },
  
  // Categories
  CATEGORIES: {
    LIST: '/api/v1/categories',
    DETAIL: '/api/v1/categories/{id}',
  },
  
  // Vendors
  VENDORS: {
    LIST: '/api/v1/vendors',
    DETAIL: '/api/v1/vendors/{id}',
  },
  
  // Cart
  CART: {
    GET: '/api/v1/cart',
    ADD: '/api/v1/cart/add',
    UPDATE: '/api/v1/cart/update',
    REMOVE: '/api/v1/cart/remove/{id}',
  },
  
  // Orders
  ORDERS: {
    CREATE: '/api/v1/orders',
    LIST: '/api/v1/orders',
    DETAIL: '/api/v1/orders/{id}',
  },
  
  // Locations
  LOCATIONS: {
    LIST: '/api/v1/locations',
  },
  
  // Payments
  PAYMENTS: {
    INITIATE: '/api/v1/payments/initiate',
    CONFIRM: '/api/v1/payments/confirm',
  },
  
  // Profile
  PROFILE: {
    GET: '/api/v1/profile',
    UPDATE: '/api/v1/profile',
  },
  
  // Miscellaneous
  CONFIG: '/api/v1/config',
  GUIDES: '/api/v1/content/guides',
};

// Request configuration
export const REQUEST_CONFIG = {
  headers: {
    'Content-Type': 'application/json',
  },
  credentials: 'include' as RequestCredentials,
};

// Build full URL helper
export const buildApiUrl = (endpoint: string, params?: Record<string, string>): string => {
  let url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`{${key}}`, value);
    });
  }
  
  return url;
};

