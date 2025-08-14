import React, { createContext, useContext, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext();

const initialState = {
  repositoryUrl: '',
  selectedTemplate: 'default',
  analysisResult: null,
  readmeContent: '',
  isGenerating: false,
  error: null,
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_REPOSITORY_URL':
      return { ...state, repositoryUrl: action.payload };
    
    case 'SET_SELECTED_TEMPLATE':
      return { ...state, selectedTemplate: action.payload };
    
    case 'SET_ANALYSIS_RESULT':
      return { ...state, analysisResult: action.payload };
    
    case 'SET_README_CONTENT':
      return { ...state, readmeContent: action.payload };
    
    case 'SET_GENERATING':
      return { ...state, isGenerating: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    case 'RESET_APP':
      return { ...initialState, selectedTemplate: state.selectedTemplate };
    
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [preferences, setPreferences] = useLocalStorage('readme-generator-preferences', {
    theme: 'light',
    defaultTemplate: 'default',
    autoSave: true,
  });

  const actions = {
    setRepositoryUrl: (url) => dispatch({ type: 'SET_REPOSITORY_URL', payload: url }),
    setSelectedTemplate: (template) => dispatch({ type: 'SET_SELECTED_TEMPLATE', payload: template }),
    setAnalysisResult: (result) => dispatch({ type: 'SET_ANALYSIS_RESULT', payload: result }),
    setReadmeContent: (content) => dispatch({ type: 'SET_README_CONTENT', payload: content }),
    setGenerating: (generating) => dispatch({ type: 'SET_GENERATING', payload: generating }),
    setError: (error) => dispatch({ type: 'SET_ERROR', payload: error }),
    clearError: () => dispatch({ type: 'CLEAR_ERROR' }),
    resetApp: () => dispatch({ type: 'RESET_APP' }),
  };

  const value = {
    ...state,
    ...actions,
    preferences,
    setPreferences,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};