import { useState, useCallback } from 'react';
import { makeApiCall } from '../services/api';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiCall = useCallback(async (method, url, data = null) => {
    setLoading(true);
    setError(null);

    try {
      const response = await makeApiCall(method, url, data);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    apiCall,
    loading,
    error,
    clearError,
  };
};

// Specialized hooks for common API operations
export const useGitHubApi = () => {
  const { apiCall, loading, error, clearError } = useApi();

  const analyzeRepository = useCallback(async (repositoryUrl, branch = 'main') => {
    return await apiCall('post', '/github/analyze', { repositoryUrl, branch });
  }, [apiCall]);

  const getRepository = useCallback(async (owner, repo) => {
    return await apiCall('get', `/github/repo/${owner}/${repo}`);
  }, [apiCall]);

  return {
    analyzeRepository,
    getRepository,
    loading,
    error,
    clearError,
  };
};

export const useReadmeApi = () => {
  const { apiCall, loading, error, clearError } = useApi();

  const generateReadme = useCallback(async (repositoryUrl, template = 'default', options = {}) => {
    return await apiCall('post', '/readme/generate', { repositoryUrl, template, options });
  }, [apiCall]);

  const analyzeRepository = useCallback(async (repositoryUrl) => {
    return await apiCall('post', '/analyzer/analyze', { repositoryUrl });
  }, [apiCall]);

  return {
    generateReadme,
    analyzeRepository,
    loading,
    error,
    clearError,
  };
};

export const useTemplatesApi = () => {
  const { apiCall, loading, error, clearError } = useApi();

  const listTemplates = useCallback(async () => {
    return await apiCall('get', '/templates');
  }, [apiCall]);

  const getTemplate = useCallback(async (name) => {
    return await apiCall('get', `/templates/${name}`);
  }, [apiCall]);

  const getTemplateInfo = useCallback(async (name) => {
    return await apiCall('get', `/templates/${name}/info`);
  }, [apiCall]);

  return {
    listTemplates,
    getTemplate,
    getTemplateInfo,
    loading,
    error,
    clearError,
  };
};