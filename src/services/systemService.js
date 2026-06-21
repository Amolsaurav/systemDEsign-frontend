import api from './api';

export const systemService = {
  generate: async (topic, difficulty, systemType, trafficScale, requirements) => {
    const response = await api.post('/systems/generate', {
      topic,
      difficulty,
      systemType,
      trafficScale,
      requirements,
    });
    return response.data;
  },

  getHistory: async () => {
    const response = await api.get('/systems/history');
    return response.data;
  },

  getSaved: async () => {
    const response = await api.get('/systems/saved');
    return response.data;
  },

  getDetails: async (id) => {
    const response = await api.get(`/systems/${id}`);
    return response.data;
  },

  toggleSave: async (id) => {
    const response = await api.post(`/systems/${id}/toggle-save`);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/systems/${id}`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  getRecentSearches: async () => {
    const response = await api.get('/dashboard/searches');
    return response.data;
  }
};
