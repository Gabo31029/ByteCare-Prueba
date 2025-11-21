export * from './colors';

export const APP_NAME = 'RIMAC Vida Continua';
export const API_BASE_URL = __DEV__ 
  ? 'https://api-dev.rimac-vida-continua.com' 
  : 'https://api.rimac-vida-continua.com';

export const STORAGE_KEYS = {
  USER: '@rimac:user',
  TOKEN: '@rimac:token',
  HEALTH_DATA: '@rimac:health_data',
  SYNC_QUEUE: '@rimac:sync_queue',
};

