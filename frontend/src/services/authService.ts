import apiClient from './apiClient';
import config from '@config';
import { LoginRequest, LoginResponse, RegisterRequest, User, ApiResponse } from '@types';

export const authService = {
  /**
   * Login user with email and password
   */
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<ApiResponse<LoginResponse>>(
      config.endpoints.auth.login,
      credentials
    );
    
    if (response.data.success && response.data.data) {
      // Store token and user data
      localStorage.setItem(config.tokenKey, response.data.data.token);
      localStorage.setItem(config.userKey, JSON.stringify(response.data.data.user));
      
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Login failed');
  },

  /**
   * Register new user and enroll in courses
   */
  register: async (data: RegisterRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<ApiResponse<LoginResponse>>(
      config.endpoints.auth.register,
      data
    );
    
    if (response.data.success && response.data.data) {
      // Store token and user data
      localStorage.setItem(config.tokenKey, response.data.data.token);
      localStorage.setItem(config.userKey, JSON.stringify(response.data.data.user));
      
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Registration failed');
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    try {
      await apiClient.post(config.endpoints.auth.logout);
    } finally {
      // Clear local storage regardless of API response
      localStorage.removeItem(config.tokenKey);
      localStorage.removeItem(config.userKey);
    }
  },

  /**
   * Get current user data from token
   */
  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get<ApiResponse<User>>(
      config.endpoints.auth.me
    );
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error('Failed to fetch user data');
  },

  /**
   * Get stored user data from localStorage
   */
  getStoredUser: (): User | null => {
    const userData = localStorage.getItem(config.userKey);
    return userData ? JSON.parse(userData) : null;
  },

  /**
   * Get stored token from localStorage
   */
  getStoredToken: (): string | null => {
    return localStorage.getItem(config.tokenKey);
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(config.tokenKey);
  },
};

export default authService;
