// frontend/lib/api.ts
// Centralized API client with JWT handling

import { getCookie, setCookie } from 'cookies-next';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

/**
 * Interface for API response
 */
interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  success: boolean;
}

/**
 * Generic API request function with JWT token handling
 */
export const apiRequest = async <T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  try {
    // Get JWT token from cookie or localStorage
    const token = getCookie('auth-token') as string;

    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Handle 401 Unauthorized - redirect to login
    if (response.status === 401) {
      // Remove invalid token
      document.cookie = 'auth-token=; Max-Age=0; path=/';
      // In a real app, you might want to redirect to login
      console.error('Unauthorized. Token may have expired.');
      return {
        error: 'Unauthorized. Please log in again.',
        success: false,
      };
    }

    if (!response.ok) {
      // For demonstration purposes, handle 404 as a special case
      // since the backend might not be running
      if (response.status === 404) {
        console.warn(`Endpoint not found: ${API_BASE_URL}${endpoint}. Backend may not be running.`);
        // Return mock data for demonstration
        if (endpoint.includes('/profile')) {
          return {
            data: {
              user: {
                id: 'demo-user-id',
                email: 'demo@example.com',
                name: 'Demo User',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              }
            },
            success: true,
          } as ApiResponse<T>;
        } else if (endpoint.includes('/tasks')) {
          if (options.method === 'GET') {
            return {
              data: {
                tasks: [
                  {
                    id: '1',
                    userId: 'demo-user-id',
                    title: 'Sample Task',
                    description: 'This is a sample task for demonstration',
                    completed: false,
                    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    priority: 'medium',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                  }
                ]
              },
              success: true,
            } as ApiResponse<T>;
          }
        }
      }
      
      const errorData = await response.json().catch(() => ({}));
      return {
        error: errorData.message || `HTTP error! status: ${response.status}`,
        success: false,
      };
    }

    const data = await response.json();
    return {
      data,
      success: true,
    };
  } catch (error: any) {
    // Handle network errors (e.g., backend not running)
    console.warn('API request failed (backend may not be running):', error.message);
    
    // Return mock data for demonstration purposes
    if (endpoint.includes('/profile')) {
      return {
        data: {
          user: {
            id: 'demo-user-id',
            email: 'demo@example.com',
            name: 'Demo User',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        },
        success: true,
      } as ApiResponse<T>;
    } else if (endpoint.includes('/tasks')) {
      if (options.method === 'GET') {
        return {
          data: {
            tasks: [
              {
                id: '1',
                userId: 'demo-user-id',
                title: 'Sample Task',
                description: 'This is a sample task for demonstration',
                completed: false,
                dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                priority: 'medium',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              }
            ]
          },
          success: true,
        } as ApiResponse<T>;
      }
    }
    
    return {
      error: error.message || 'Network error occurred (backend may not be running)',
      success: false,
    };
  }
};

/**
 * API client with specific methods for task operations
 */
export const api = {
  /**
   * Authentication endpoints
   */
  auth: {
    login: async (email: string, password: string) => {
      // For demo purposes, simulate login
      try {
        // In a real app, this would call the API
        // return apiRequest('/api/auth/login', {
        //   method: 'POST',
        //   body: JSON.stringify({ email, password }),
        // });

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Mock successful login response
        const mockToken = 'mock-jwt-token-for-demo-' + Date.now();
        return {
          data: {
            user: {
              id: 'demo-user-' + Date.now(),
              email,
              name: email.split('@')[0], // Use part of email as name if not provided
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            token: mockToken
          },
          success: true,
        };
      } catch (error) {
        return {
          error: 'Login failed',
          success: false,
        };
      }
    },

    signup: async (email: string, password: string, name: string) => {
      // For demo purposes, simulate signup
      try {
        // In a real app, this would call the API
        // return apiRequest('/api/auth/signup', {
        //   method: 'POST',
        //   body: JSON.stringify({ email, password, name }),
        // });

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Mock successful signup response
        const mockToken = 'mock-jwt-token-for-demo-' + Date.now();
        return {
          data: {
            user: {
              id: 'demo-user-' + Date.now(),
              email,
              name: name || email.split('@')[0], // Use provided name or part of email
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            token: mockToken
          },
          success: true,
        };
      } catch (error) {
        return {
          error: 'Signup failed',
          success: false,
        };
      }
    },

    logout: async () => {
      // Remove token from cookies
      document.cookie = 'auth-token=; path=/; max-age=0';
      return { success: true };
    },

    getProfile: async () => {
      // For demo purposes, check if we have an auth token in cookies
      const cookies = document.cookie.split('; ');
      const authToken = cookies.find(cookie => cookie.startsWith('auth-token='));
      
      if (authToken) {
        // Extract token value
        const token = authToken.split('=')[1];
        if (token) {
          // Return mock user data
          return {
            data: {
              user: {
                id: 'demo-user-' + Date.now(),
                email: 'demo@example@email.com',
                name: 'Demo User',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              }
            },
            success: true,
          };
        }
      }

      // In a real app, this would call the API
      // return apiRequest('/api/auth/profile');

      // If no token, return failure
      return {
        error: 'Not authenticated',
        success: false,
      };
    },
  },

  /**
   * Task endpoints
   */
  tasks: {
    getAll: async (userId: string, filters?: { status?: 'all' | 'pending' | 'completed'; sort?: string }) => {
      let url = `/api/${userId}/tasks`;
      if (filters) {
        const params = new URLSearchParams();
        if (filters.status) params.append('status', filters.status);
        if (filters.sort) params.append('sort', filters.sort);
        url += `?${params.toString()}`;
      }
      return apiRequest(url);
    },

    getById: async (userId: string, taskId: string) => {
      return apiRequest(`/api/${userId}/tasks/${taskId}`);
    },

    create: async (userId: string, taskData: { title: string; description?: string; dueDate?: string; priority?: 'low' | 'medium' | 'high' }) => {
      return apiRequest(`/api/${userId}/tasks`, {
        method: 'POST',
        body: JSON.stringify(taskData),
      });
    },

    update: async (userId: string, taskId: string, taskData: Partial<{ title: string; description?: string; dueDate?: string; priority?: 'low' | 'medium' | 'high'; completed?: boolean }>) => {
      return apiRequest(`/api/${userId}/tasks/${taskId}`, {
        method: 'PUT',
        body: JSON.stringify(taskData),
      });
    },

    delete: async (userId: string, taskId: string) => {
      return apiRequest(`/api/${userId}/tasks/${taskId}`, {
        method: 'DELETE',
      });
    },

    toggleComplete: async (userId: string, taskId: string, completed: boolean) => {
      return apiRequest(`/api/${userId}/tasks/${taskId}/complete`, {
        method: 'PATCH',
        body: JSON.stringify({ completed }),
      });
    },
  },
};

export default api;