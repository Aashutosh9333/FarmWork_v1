import api from './api.js';

export default {
  create: (payload) => api.post('/equipment', payload),
  mine: () => api.get('/equipment/mine'),
  browse: ({ search, workType, district } = {}) => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (workType) params.set('workType', workType);
    if (district) params.set('district', district);
    const qs = params.toString();
    return api.get(`/equipment${qs ? `?${qs}` : ''}`);
  },
  update: (id, payload) => api.patch(`/equipment/${id}`, payload),
};