import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';

const RepoInput = ({ 
  onSubmit, 
  initialUrl = '', 
  initialTemplate = 'default', 
  compact = false 
}) => {
  const [repoUrl, setRepoUrl] = useState(initialUrl);
  const [selectedTemplate] = useState(initialTemplate);
  const [error, setError] = useState('');

  const validateGitHubUrl = (url) => {
    const githubRegex = /^https:\/\/github\.com\/[\w\-\.]+\/[\w\-\.]+\/?$/;
    return githubRegex.test(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!repoUrl) {
      setError('Please enter a GitHub repository URL');
      return;
    }

    if (!validateGitHubUrl(repoUrl)) {
      setError('Please enter a valid GitHub repository URL (e.g., https://github.com/user/repo)');
      return;
    }

    onSubmit(repoUrl, selectedTemplate);
  };


  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="repo-input-compact">
        <div className="input-group">
          <input
            type="url"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/user/repo"
            className={`repo-input ${error ? 'error' : ''}`}
          />
          <button type="submit">
            Generate
          </button>
        </div>
        {error && <p className="error-message">{error}</p>}
      </form>
    );
  }

  return (
    <div className="repo-input-container">
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="url"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/username/repository"
            className={`repo-input ${error ? 'error' : ''}`}
            autoFocus
          />
          <button type="submit">
            Generate
          </button>
        </div>
        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  );
};

export default RepoInput;