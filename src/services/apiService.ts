
import { API_ENDPOINTS, buildApiUrl, REQUEST_CONFIG } from '@/config/apiConfig';
import { mockProducts, mockVendors } from '@/data/mockData';

// Types for API responses
export interface ApiResponse<T = any> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface ProductsQuery {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderRequest {
  cartId: string;
  vendorId: string;
  deliveryAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
}

class ApiService {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('authToken');
    return {
      ...REQUEST_CONFIG.headers,
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async makeRequest<T>(
    url: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(url, {
        ...REQUEST_CONFIG,
        ...options,
        headers: {
          ...this.getAuthHeaders(),
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      // Return mock data on API failure for development
      return this.getMockResponse<T>(url);
    }
  }

  private getMockResponse<T>(url: string): ApiResponse<T> {
    // Return appropriate mock data based on URL
    if (url.includes('/products')) {
      return {
        data: mockProducts as T,
        success: true,
        message: 'Mock data loaded',
      };
    }
    if (url.includes('/vendors')) {
      return {
        data: mockVendors as T,
        success: true,
        message: 'Mock data loaded',
      };
    }
    return {
      data: [] as T,
      success: true,
      message: 'Mock data loaded',
    };
  }

  // Authentication
  async login(credentials: LoginRequest): Promise<ApiResponse<{ user: any; token: string }>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.AUTH.LOGIN), {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async logout(): Promise<ApiResponse> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.AUTH.LOGOUT), {
      method: 'POST',
    });
  }

  async getCurrentUser(): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.AUTH.ME));
  }

  // Products
  async getProducts(query?: ProductsQuery): Promise<ApiResponse<any[]>> {
    const queryParams = new URLSearchParams();
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const url = `${buildApiUrl(API_ENDPOINTS.PRODUCTS.LIST)}?${queryParams}`;
    return this.makeRequest(url);
  }

  async getProduct(id: string): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.PRODUCTS.DETAIL, { id }));
  }

  // Categories
  async getCategories(): Promise<ApiResponse<any[]>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.CATEGORIES.LIST));
  }

  // Vendors
  async getVendors(): Promise<ApiResponse<any[]>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.VENDORS.LIST));
  }

  async getVendor(id: string): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.VENDORS.DETAIL, { id }));
  }

  // Cart
  async getCart(): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.CART.GET));
  }

  async addToCart(item: CartItem): Promise<ApiResponse> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.CART.ADD), {
      method: 'POST',
      body: JSON.stringify(item),
    });
  }

  async updateCartItem(itemId: string, quantity: number): Promise<ApiResponse> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.CART.UPDATE), {
      method: 'POST',
      body: JSON.stringify({ itemId, quantity }),
    });
  }

  async removeFromCart(itemId: string): Promise<ApiResponse> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.CART.REMOVE, { id: itemId }), {
      method: 'DELETE',
    });
  }

  // Orders
  async createOrder(orderData: OrderRequest): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.ORDERS.CREATE), {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrders(): Promise<ApiResponse<any[]>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.ORDERS.LIST));
  }

  async getOrder(id: string): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.ORDERS.DETAIL, { id }));
  }

  // Locations
  async getLocations(): Promise<ApiResponse<any[]>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.LOCATIONS.LIST));
  }

  // Payments
  async initiatePayment(data: any): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.PAYMENTS.INITIATE), {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async confirmPayment(data: any): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.PAYMENTS.CONFIRM), {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Profile
  async getProfile(): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.PROFILE.GET));
  }

  async updateProfile(data: any): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.PROFILE.UPDATE), {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Configuration
  async getConfig(): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.CONFIG));
  }

  async getGuides(): Promise<ApiResponse<any>> {
    return this.makeRequest(buildApiUrl(API_ENDPOINTS.GUIDES));
  }
}

export const apiService = new ApiService();
