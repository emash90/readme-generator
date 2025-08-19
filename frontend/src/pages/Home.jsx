import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import RepoInput from '../components/RepoInput';
import TemplateSelector from '../components/TemplateSelector';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const navigate = useNavigate();
  const { setRepositoryUrl, setSelectedTemplate } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const handleGetStarted = async (repoUrl, template) => {
    setIsLoading(true);
    
    try {
      setRepositoryUrl(repoUrl);
      setSelectedTemplate(template);
      
      // Navigate to editor
      navigate('/editor');
    } catch (error) {
      console.error('Error starting:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="home-page">
      <div className="main-container">
        <div className="content">
          <h1 className="title">README Generator</h1>
          <p className="subtitle">Create professional documentation for your repositories</p>
          
          <div className="input-wrapper">
            {isLoading ? (
              <LoadingSpinner message="Setting up your project..." />
            ) : (
              <RepoInput onSubmit={handleGetStarted} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;