import apiClient from './apiClient';
import config from '@config';
import { Course, ApiResponse } from '@types';

export const courseService = {
  /**
   * Get all available courses
   */
  getAllCourses: async (): Promise<Course[]> => {
    const response = await apiClient.get<ApiResponse<Course[]>>(
      config.endpoints.courses
    );
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    return [];
  },

  /**
   * Get course by ID
   */
  getCourseById: async (id: number): Promise<Course> => {
    const response = await apiClient.get<ApiResponse<Course>>(
      `${config.endpoints.courses}/${id}`
    );
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error('Course not found');
  },

  /**
   * Get courses by type (MUSIC or DANCE)
   */
  getCoursesByType: async (type: string): Promise<Course[]> => {
    const response = await apiClient.get<ApiResponse<Course[]>>(
      `${config.endpoints.courses}/type/${type}`
    );
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    return [];
  },
};

export default courseService;
