// Shared types and constants for the Tomato application

// Order statuses
export const ORDER_STATUS = {
  PENDING: 'Pending',
  ACCEPTED: 'Accepted',
  DECLINED: 'Declined',
  IN_PROGRESS: 'In Progress',
  READY: 'Ready',
  PICKED_UP: 'Picked Up',
  DELIVERED: 'Delivered'
};

// User types
export const USER_TYPES = {
  CHEF: 'chef',
  DELIVERY: 'delivery',
  CUSTOMER: 'customer'
};

// API endpoints
export const API_ENDPOINTS = {
  // Chef endpoints
  CHEF_ORDERS: '/api/chef/orders',
  CHEF_ANALYTICS: '/api/chef/analytics',
  
  // Delivery endpoints
  DELIVERY_ORDERS: '/api/delivery/orders',
  DELIVERY_EARNINGS: '/api/delivery/earnings',
  
  // AI endpoints
  AI_RECIPE: '/api/ai/recipe',
  AI_CHAT: '/api/ai/chat'
};

// Common validation rules
export const VALIDATION_RULES = {
  PHONE_REGEX: /^[0-9]{10}$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MIN_PASSWORD_LENGTH: 8
};

// UI constants
export const UI_CONSTANTS = {
  MAX_ITEMS_PER_PAGE: 10,
  DEBOUNCE_DELAY: 300,
  TOAST_DURATION: 3000
};

// Currency and formatting
export const CURRENCY = {
  SYMBOL: '₹',
  LOCALE: 'en-IN'
};

