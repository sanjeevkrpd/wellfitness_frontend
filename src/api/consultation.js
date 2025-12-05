import api from './axios';

export const consultationAPI = {
  getAll: () => api.get('/consultations'),
  getById: (id) => api.get(`/consultations/${id}`),
  create: (data) => api.post('/consultations', data),
  update: (id, data) => api.put(`/consultations/${id}`, data),
  delete: (id) => api.delete(`/consultations/${id}`),
  getAvailableSlots: (dietician, date) => 
    api.get('/consultations/slots/available', { params: { dietician, date } }),
};