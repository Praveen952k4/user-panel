
# API Structure Documentation

This document outlines the proposed API structure for the crackers e-commerce application. These endpoints should be implemented using Supabase's native integration in Lovable.

## Base URL
```
/api/v1
```

## Authentication Endpoints

### POST /api/v1/auth/login
Login user with email and password
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

### POST /api/v1/auth/register
Register new user
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "User Name",
  "phone": "+91-1234567890"
}
```

### POST /api/v1/auth/logout
Logout current user

## Products Endpoints

### GET /api/v1/products
Get all products with optional filtering
Query parameters:
- `category`: string
- `search`: string
- `minPrice`: number
- `maxPrice`: number
- `sortBy`: 'price' | 'name' | 'date'
- `sortOrder`: 'asc' | 'desc'
- `page`: number
- `limit`: number

### GET /api/v1/products/:id
Get specific product by ID

### GET /api/v1/categories
Get all product categories

## Cart Endpoints

### GET /api/v1/cart
Get current user's cart

### POST /api/v1/cart/items
Add item to cart
```json
{
  "productId": "product-uuid",
  "quantity": 2
}
```

### PUT /api/v1/cart/items/:itemId
Update cart item quantity
```json
{
  "quantity": 3
}
```

### DELETE /api/v1/cart/items/:itemId
Remove item from cart

### DELETE /api/v1/cart
Clear entire cart

## Orders Endpoints

### GET /api/v1/orders
Get user's order history

### POST /api/v1/orders
Create new order
```json
{
  "cartId": "cart-uuid",
  "vendorId": "vendor-uuid",
  "deliveryAddress": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "paymentMethod": "card"
}
```

### GET /api/v1/orders/:id
Get specific order details

### PUT /api/v1/orders/:id/status
Update order status (admin only)

## Vendors Endpoints

### GET /api/v1/vendors
Get all available vendors

### GET /api/v1/vendors/:id
Get specific vendor details

### GET /api/v1/vendors/:id/pricing
Get vendor-specific pricing for cart items

## Payments Endpoints

### POST /api/v1/payments/create-intent
Create payment intent
```json
{
  "orderId": "order-uuid",
  "amount": 5000
}
```

### POST /api/v1/payments/confirm
Confirm payment
```json
{
  "paymentIntentId": "pi_xxx",
  "paymentMethodId": "pm_xxx"
}
```

## User Profile Endpoints

### GET /api/v1/user/profile
Get current user profile

### PUT /api/v1/user/profile
Update user profile
```json
{
  "name": "Updated Name",
  "phone": "+91-9876543210",
  "addresses": [
    {
      "type": "home",
      "street": "123 Main St",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001"
    }
  ]
}
```

## Error Handling

All endpoints return consistent error responses:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data",
    "details": ["Field 'email' is required"]
  }
}
```

## Response Status Codes

- `200 OK`: Successful request
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `409 Conflict`: Resource conflict
- `500 Internal Server Error`: Server error

## Authentication

All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <jwt-token>
```

## Rate Limiting

- 100 requests per minute for authenticated users
- 20 requests per minute for unauthenticated users

## Pagination

List endpoints support pagination:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

This structure should be implemented using Supabase's Row Level Security (RLS) policies, database functions, and Edge Functions for complex business logic.
