import api from './axios';

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const dsaAPI = {
  getQuestions: () => api.get('/dsa/questions'),
  getQuestion: (id) => api.get(`/dsa/questions/${id}`),
  runCode: (data) => api.post('/dsa/run', data),
  submit: (data) => api.post('/dsa/submit', data),
};

export const hrAPI = {
  getQuestions: () => api.get('/hr/questions'),
  evaluate: (data) => api.post('/hr/evaluate', data),
};

export const resumeAPI = {
  analyze: (formData) =>
    api.post('/resume/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export const roadmapAPI = {
  generate: (data) => api.post('/roadmap/generate', data),
};

export const analyticsAPI = {
  getSummary: () => api.get('/analytics/summary'),
};

export const historyAPI = {
  getDSA: (params) => api.get('/history/dsa', { params }),
  getHR: (params) => api.get('/history/hr', { params }),
  getDSADetail: (id) => api.get(`/history/dsa/${id}`),
  getHRDetail: (id) => api.get(`/history/hr/${id}`),
};
