import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any auth tokens here if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response.data;
  },
  (error) => {
    console.error('API Response Error:', error);
    
    let errorMessage = 'An unexpected error occurred';
    
    if (error.response) {
      // Server responded with error status
      errorMessage = error.response.data?.message || `Server error: ${error.response.status}`;
    } else if (error.request) {
      // Request made but no response
      errorMessage = 'Network error: Unable to reach the server';
    } else {
      // Something else happened
      errorMessage = error.message;
    }
    
    return Promise.reject(new Error(errorMessage));
  }
);

// API methods
export const apiService = {
  // GitHub endpoints
  github: {
    analyze: (repositoryUrl, branch = 'main') =>
      api.post('/github/analyze', { repositoryUrl, branch }),
    
    getRepository: (owner, repo) =>
      api.get(`/github/repo/${owner}/${repo}`),
    
    getContents: (owner, repo, path = '') =>
      api.get(`/github/repo/${owner}/${repo}/contents/${path}`),
  },

  // Analyzer endpoints
  analyzer: {
    analyze: (repositoryUrl) =>
      api.post('/analyzer/analyze', { repositoryUrl }),
  },

  // README endpoints
  readme: {
    generate: (repositoryUrl, template = 'default', options = {}) =>
      api.post('/readme/generate', { repositoryUrl, template, options }),
  },

  // Templates endpoints
  templates: {
    list: () => api.get('/templates'),
    get: (name) => api.get(`/templates/${name}`),
    getInfo: (name) => api.get(`/templates/${name}/info`),
  },

  // Health check
  health: {
    check: () => api.get('/health'),
  },
};

// Generic API call function
export const makeApiCall = async (method, url, data = null) => {
  try {
    let response;
    switch (method.toLowerCase()) {
      case 'get':
        response = await api.get(url);
        break;
      case 'post':
        response = await api.post(url, data);
        break;
      case 'put':
        response = await api.put(url, data);
        break;
      case 'patch':
        response = await api.patch(url, data);
        break;
      case 'delete':
        response = await api.delete(url);
        break;
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }
    return response;
  } catch (error) {
    throw error;
  }
};

export default api;