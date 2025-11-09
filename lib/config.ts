// Configuration for connecting to the public marketing website
export const PUBLIC_SITE_URL = process.env.NEXT_PUBLIC_PUBLIC_SITE_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  // Auth endpoints
  auth: {
    signin: `${PUBLIC_SITE_URL}/api/auth/signin`,
    signout: `${PUBLIC_SITE_URL}/api/auth/signout`,
    session: `${PUBLIC_SITE_URL}/api/auth/session`,
  },
  // Content endpoints
  examples: `${PUBLIC_SITE_URL}/api/examples`,
  categories: `${PUBLIC_SITE_URL}/api/categories`,
  subscriptions: `${PUBLIC_SITE_URL}/api/subscriptions`,
  users: `${PUBLIC_SITE_URL}/api/users`,
  stats: `${PUBLIC_SITE_URL}/api/stats`,
};









