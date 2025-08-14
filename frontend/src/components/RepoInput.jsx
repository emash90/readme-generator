import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';

const RepoInput = ({ 
  onSubmit, 
  initialUrl = '', 
  initialTemplate = 'default', 
  compact = false 
}) => {
  const [repoUrl, setRepoUrl] = useState(initialUrl);
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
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

  const templates = [
    { value: 'default', label: 'Default' },
    { value: 'minimal', label: 'Minimal' },
    { value: 'detailed', label: 'Detailed' },
    { value: 'api', label: 'API Project' },
    { value: 'library', label: 'Library' },
    { value: 'cli', label: 'CLI Tool' },
  ];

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
          <select
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="template-select"
          >
            {templates.map(template => (
              <option key={template.value} value={template.value}>
                {template.label}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">
            Analyze
          </button>
        </div>
        {error && <p className="error-message">{error}</p>}
      </form>
    );
  }

  return (
    <div className="repo-input-container">
      <form onSubmit={handleSubmit} className="repo-input-form">
        <div className="form-section">
          <label htmlFor="repoUrl" className="form-label">
            GitHub Repository URL
          </label>
          <input
            id="repoUrl"
            type="url"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/username/repository"
            className={`form-input ${error ? 'error' : ''}`}
            autoFocus
          />
          <p className="form-help">
            Enter the URL of your GitHub repository to analyze and generate a README
          </p>
        </div>

        <div className="form-section">
          <label htmlFor="template" className="form-label">
            Template
          </label>
          <select
            id="template"
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="form-select"
          >
            {templates.map(template => (
              <option key={template.value} value={template.value}>
                {template.label}
              </option>
            ))}
          </select>
          <p className="form-help">
            Choose a template that best fits your project type
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button 
          type="submit" 
          className="btn btn-primary btn-large"
        >
          Generate README
        </button>
      </form>
    </div>
  );
};

export default RepoInput;