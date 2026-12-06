export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  appName: import.meta.env.VITE_APP_NAME || 'Sri Sai Krupa School',
  environment: import.meta.env.VITE_ENV || 'development',
  
  // Token storage key
  tokenKey: 'ssk_auth_token',
  userKey: 'ssk_user_data',
  
  // API endpoints
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      me: '/auth/me',
    },
    courses: '/courses',
    enrollments: '/enrollments',
    payments: '/payments',
    performances: '/performances',
    students: '/students',
  },
  
  // Pagination defaults
  pagination: {
    defaultPage: 0,
    defaultSize: 10,
  },
} as const;

export default config;
