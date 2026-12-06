import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import config from '@config';

// Custom error type
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  statusCode?: number;
}

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token to requests
apiClient.interceptors.request.use(
  (requestConfig: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = localStorage.getItem(config.tokenKey);
    
    if (token && requestConfig.headers) {
      requestConfig.headers.Authorization = `Bearer ${token}`;
    }
    
    return requestConfig;
  },
  (error: AxiosError): Promise<AxiosError> => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
apiClient.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    return response;
  },
  (error: AxiosError<Partial<ApiError>>): Promise<ApiError> => {
    const apiError: ApiError = {
      message: 'An unexpected error occurred',
      statusCode: error.response?.status,
    };

    if (error.response) {
      // Server responded with error status
      const data = error.response.data;
      
      apiError.message = data?.message || error.message;
      apiError.errors = data?.errors;

      // Handle 401 Unauthorized - Clear auth and redirect to login
      if (error.response.status === 401) {
        localStorage.removeItem(config.tokenKey);
        localStorage.removeItem(config.userKey);
        window.location.href = '/login';
      }

      // Handle 403 Forbidden
      if (error.response.status === 403) {
        apiError.message = 'You do not have permission to perform this action';
      }
    } else if (error.request) {
      // Request made but no response received
      apiError.message = 'No response from server. Please check your connection.';
    } else {
      // Error in request configuration
      apiError.message = error.message;
    }

    return Promise.reject(apiError);
  }
);

export default apiClient;
