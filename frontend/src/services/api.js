import axios from 'axios'

const API_URL = '/api'

const api = axios.create({
  baseURL: API_URL,
})

// Arts API
export const artsApi = {
  getAll: (params = {}) => api.get('/arts', { params }),
  getById: (id) => api.get(`/arts/${id}`),
  create: (formData) => api.post('/arts', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, data) => api.put(`/arts/${id}`, data),
  delete: (id) => api.delete(`/arts/${id}`),
}

// Albums API
export const albumsApi = {
  getAll: () => api.get('/albums'),
  getById: (id) => api.get(`/albums/${id}`),
  create: (data) => api.post('/albums', data),
  update: (id, data) => api.put(`/albums/${id}`, data),
  delete: (id) => api.delete(`/albums/${id}`),
  addArt: (albumId, artId, position = 0) => 
    api.post(`/albums/${albumId}/arts`, { art_id: artId, position }),
  removeArt: (albumId, artId) => 
    api.delete(`/albums/${albumId}/arts/${artId}`),
}

export default api
