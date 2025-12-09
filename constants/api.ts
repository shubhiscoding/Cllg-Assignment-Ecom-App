export const API_CONFIG = {
  BASE_URL: 'https://fakestoreapi.com',
  ENDPOINTS: {
    PRODUCTS: '/products',
    PRODUCT: (id: number) => `/products/${id}`,
  },
  TIMEOUT: 10000,
} as const;

export const STORAGE_KEYS = {
  CART: '@pocket_bazaar_cart',
  ORDERS: '@pocket_bazaar_orders',
} as const;
