import api from './axios';

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  updateHealthMetrics: (data) => api.put('/users/health-metrics', data),
  updateDietaryPreferences: (preferences) => 
    api.put('/users/dietary-preferences', { dietaryPreferences: preferences }),
  updateHealthGoals: (goals) => 
    api.put('/users/health-goals', { healthGoals: goals }),
  getStats: () => api.get('/users/stats'),
  changePassword: (data) => api.put('/users/change-password', data),
  deleteAccount: () => api.delete('/users/account'),
};