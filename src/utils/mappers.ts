
// Data mappers to transform backend responses to frontend models

export interface BackendProduct {
  id: string;
  title: string;
  cost: number;
  categoryName: string;
  imageURL: string;
  description: string;
  youtubeUrl?: string;
  isActive: boolean;
  createdAt: string;
}

export interface FrontendProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  youtubeUrl?: string;
  isActive: boolean;
  createdAt: string;
}

export interface BackendVendor {
  id: string;
  businessName: string;
  contactPerson: string;
  phoneNumber: string;
  email: string;
  address: string;
  rating: number;
  isVerified: boolean;
  deliveryFee: number;
}

export interface FrontendVendor {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
  address: string;
  rating: number;
  verified: boolean;
  deliveryFee: number;
}

export interface BackendUser {
  id: string;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  profileImage?: string;
  addresses: any[];
  isActive: boolean;
}

export interface FrontendUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  profileImage?: string;
  addresses: any[];
  isActive: boolean;
}

// Product mappers
export const mapProductFromBackend = (backendProduct: BackendProduct): FrontendProduct => ({
  id: backendProduct.id,
  name: backendProduct.title,
  price: backendProduct.cost,
  category: backendProduct.categoryName,
  image: backendProduct.imageURL,
  description: backendProduct.description,
  youtubeUrl: backendProduct.youtubeUrl,
  isActive: backendProduct.isActive,
  createdAt: backendProduct.createdAt,
});

export const mapProductToBackend = (frontendProduct: FrontendProduct): BackendProduct => ({
  id: frontendProduct.id,
  title: frontendProduct.name,
  cost: frontendProduct.price,
  categoryName: frontendProduct.category,
  imageURL: frontendProduct.image,
  description: frontendProduct.description,
  youtubeUrl: frontendProduct.youtubeUrl,
  isActive: frontendProduct.isActive,
  createdAt: frontendProduct.createdAt,
});

// Vendor mappers
export const mapVendorFromBackend = (backendVendor: BackendVendor): FrontendVendor => ({
  id: backendVendor.id,
  name: backendVendor.businessName,
  contact: backendVendor.contactPerson,
  phone: backendVendor.phoneNumber,
  email: backendVendor.email,
  address: backendVendor.address,
  rating: backendVendor.rating,
  verified: backendVendor.isVerified,
  deliveryFee: backendVendor.deliveryFee,
});

export const mapVendorToBackend = (frontendVendor: FrontendVendor): BackendVendor => ({
  id: frontendVendor.id,
  businessName: frontendVendor.name,
  contactPerson: frontendVendor.contact,
  phoneNumber: frontendVendor.phone,
  email: frontendVendor.email,
  address: frontendVendor.address,
  rating: frontendVendor.rating,
  isVerified: frontendVendor.verified,
  deliveryFee: frontendVendor.deliveryFee,
});

// User mappers
export const mapUserFromBackend = (backendUser: BackendUser): FrontendUser => ({
  id: backendUser.id,
  name: backendUser.fullName,
  email: backendUser.emailAddress,
  phone: backendUser.phoneNumber,
  profileImage: backendUser.profileImage,
  addresses: backendUser.addresses,
  isActive: backendUser.isActive,
});

export const mapUserToBackend = (frontendUser: FrontendUser): BackendUser => ({
  id: frontendUser.id,
  fullName: frontendUser.name,
  emailAddress: frontendUser.email,
  phoneNumber: frontendUser.phone,
  profileImage: frontendUser.profileImage,
  addresses: frontendUser.addresses,
  isActive: frontendUser.isActive,
});

// Batch mappers
export const mapProductsFromBackend = (backendProducts: BackendProduct[]): FrontendProduct[] =>
  backendProducts.map(mapProductFromBackend);

export const mapVendorsFromBackend = (backendVendors: BackendVendor[]): FrontendVendor[] =>
  backendVendors.map(mapVendorFromBackend);

// Generic error mapper
export const mapErrorResponse = (error: any) => ({
  message: error.message || 'An unexpected error occurred',
  code: error.code || 'UNKNOWN_ERROR',
  details: error.details || [],
});
