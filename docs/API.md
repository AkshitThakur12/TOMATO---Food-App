# Tomato API Documentation

## Base URL
```
http://localhost:5000
```

## Authentication
The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header for protected routes.

**Header Format:**
```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "securepassword",
  "userType": "chef",
  "restaurantName": "John's Kitchen"
}
```

**Response:**
```json
{
  "message": "User registered successfully!",
  "userId": "user_id_here"
}
```

#### POST /api/auth/login
Login with email/phone and password.

**Body:**
```json
{
  "emailOrPhone": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "message": "Login successful!",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "userType": "chef",
    "restaurantName": "John's Kitchen"
  }
}
```

#### GET /api/auth/profile
Get current user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "userType": "chef",
  "restaurantName": "John's Kitchen",
  "isActive": true,
  "lastLogin": "2024-01-15T10:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Chef Endpoints

#### GET /api/chef/orders
Get all orders for a specific chef.

**Parameters:**
- `chefId` (query): Chef's unique identifier

**Response:**
```json
[
  {
    "_id": "order_id",
    "orderId": "#2812-01",
    "customer": {
      "name": "Anisha Patel",
      "phone": "9876543210",
      "address": "House 123, Phase 5, Mohali"
    },
    "items": [
      {
        "name": "Paneer Butter Masala",
        "quantity": 1,
        "price": 250
      }
    ],
    "total": 450,
    "status": "Pending",
    "orderTime": "2024-01-15T10:30:00Z"
  }
]
```

#### POST /api/chef/orders/:id/accept
Accept an order.

**Response:**
```json
{
  "_id": "order_id",
  "status": "Accepted",
  "updatedAt": "2024-01-15T10:35:00Z"
}
```

#### POST /api/chef/orders/:id/decline
Decline an order.

**Response:**
```json
{
  "_id": "order_id",
  "status": "Declined",
  "updatedAt": "2024-01-15T10:35:00Z"
}
```

#### GET /api/chef/analytics
Get sales analytics for a chef.

**Parameters:**
- `chefId` (query): Chef's unique identifier

**Response:**
```json
{
  "totalSales": 15000,
  "orderCount": 25,
  "orders": [...]
}
```

### Delivery Partner Endpoints

#### GET /api/delivery/orders
Get available orders for pickup.

**Response:**
```json
[
  {
    "_id": "order_id",
    "orderId": "#2812-03",
    "status": "Ready",
    "chefId": {
      "_id": "chef_id",
      "name": "Chef Priya",
      "address": "Chef Priya's Kitchen, Sec 70"
    }
  }
]
```

#### POST /api/delivery/orders/:id/accept
Accept a delivery order.

**Body:**
```json
{
  "deliveryPartnerId": "delivery_partner_id"
}
```

#### GET /api/delivery/earnings
Get earnings for a delivery partner.

**Parameters:**
- `deliveryPartnerId` (query): Delivery partner's unique identifier
- `period` (query): "daily", "weekly", or "monthly" (default: "daily")

**Response:**
```json
{
  "totalEarnings": 850.00,
  "deliveryCount": 5,
  "period": "daily",
  "orders": [...]
}
```

### AI Endpoints

#### POST /api/ai/recipe
Get recipe suggestions based on ingredients.

**Body:**
```json
{
  "ingredients": "chicken, spinach, tomatoes"
}
```

**Response:**
```json
{
  "recipeName": "Spicy Tomato Basil Chicken",
  "instructions": "1. Sauté chicken in a pan...",
  "cookingTime": "25 minutes",
  "difficulty": "Easy",
  "ingredients": ["chicken breast", "spinach", "tomatoes"]
}
```

#### POST /api/ai/chat
Get AI chat support.

**Body:**
```json
{
  "message": "I'm having trouble finding the address",
  "userType": "delivery"
}
```

**Response:**
```json
{
  "reply": "I'm sorry, I'm having trouble finding that address..."
}
```

## Error Responses

All endpoints return errors in the following format:

```json
{
  "message": "Error description"
}
```

Common HTTP status codes:
- `200`: Success
- `400`: Bad Request
- `404`: Not Found
- `500`: Internal Server Error
