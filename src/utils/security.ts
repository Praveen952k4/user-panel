
// Security utilities for session management and authentication

export interface SessionData {
  token: string;
  expiresAt: number;
  userId: string;
}

// Generate cryptographically secure session token
export const generateSecureToken = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

// Validate session token format
export const isValidTokenFormat = (token: string): boolean => {
  return /^[a-f0-9]{64}$/i.test(token);
};

// Check if session is expired
export const isSessionExpired = (expiresAt: number): boolean => {
  return Date.now() >= expiresAt;
};

// Create session expiry time (24 hours from now)
export const createSessionExpiry = (): number => {
  return Date.now() + (24 * 60 * 60 * 1000);
};

// Secure storage helpers
export const secureStorageKeys = {
  USER_SESSION: 'crackers_user_session',
  CART_DATA: 'crackers_cart_data',
} as const;

// Clear all sensitive data from storage
export const clearAllSecureData = (): void => {
  Object.values(secureStorageKeys).forEach(key => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
};

// Validate user session data
export const validateSessionData = (data: any): data is SessionData => {
  return (
    data &&
    typeof data.token === 'string' &&
    typeof data.expiresAt === 'number' &&
    typeof data.userId === 'string' &&
    isValidTokenFormat(data.token) &&
    !isSessionExpired(data.expiresAt)
  );
};
