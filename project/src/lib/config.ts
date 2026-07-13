export const BACKEND_URL = (
  import.meta.env.VITE_BACKEND_URL || 'https://zamato-production-c750.up.railway.app'
).replace(/\/$/, '');

export const API_URL = `${BACKEND_URL}/api`;
