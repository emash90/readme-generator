import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { useApi } from '../hooks/useApi';
import LoadingSpinner from '../components/LoadingSpinner';
import RepoInput from '../components/RepoInput';
import MarkdownPreview from '../components/MarkdownPreview';

const Editor = () => {
  const { 
    repositoryUrl, 
    selectedTemplate, 
    readmeContent, 
    setReadmeContent,
    analysisResult,
    setAnalysisResult 
  } = useApp();
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const { apiCall } = useApi();

  useEffect(() => {
    if (repositoryUrl && !analysisResult) {
      analyzeRepository();
    }
  }, [repositoryUrl]);

  const analyzeRepository = async () => {
    if (!repositoryUrl) return;
    
    setIsAnalyzing(true);
    try {
      const result = await apiCall('post', '/analyzer/analyze', {
        repositoryUrl
      });
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateReadme = async () => {
    if (!repositoryUrl || !selectedTemplate) return;
    
    setIsGenerating(true);
    try {
      const result = await apiCall('post', '/readme/generate', {
        repositoryUrl,
        template: selectedTemplate,
        options: {
          includeInstallation: true,
          includeUsage: true,
          includeContributing: true,
          includeLicense: true,
          includeBadges: true,
        }
      });
      setReadmeContent(result.content);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRepoChange = (newUrl, template) => {
    setRepositoryUrl(newUrl);
    setSelectedTemplate(template);
    setAnalysisResult(null);
    setReadmeContent('');
  };

  const handleExport = () => {
    if (!readmeContent) return;
    
    const blob = new Blob([readmeContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isAnalyzing) {
    return (
      <div className="editor-page">
        <div className="editor-container">
          <LoadingSpinner message="Analyzing repository..." />
        </div>
      </div>
    );
  }

  return (
    <div className="editor-page">
      <div className="editor-container">
        <div className="editor-header">
          <RepoInput 
            initialUrl={repositoryUrl}
            initialTemplate={selectedTemplate}
            onSubmit={handleRepoChange}
            compact={true}
          />
          
          <div className="editor-actions">
            <button 
              onClick={generateReadme} 
              disabled={!repositoryUrl || isGenerating}
              className="btn btn-primary"
            >
              {isGenerating ? 'Generating...' : 'Generate'}
            </button>
            
            {readmeContent && (
              <button 
                onClick={handleExport}
                className="btn btn-secondary"
              >
                Export
              </button>
            )}
          </div>
        </div>

        <div className="editor-content">
          {analysisResult && (
            <div className="analysis-info">
              <p>Repository analyzed successfully</p>
            </div>
          )}
          
          {readmeContent && (
            <div className="preview-container">
              <MarkdownPreview
                content={readmeContent}
                loading={isGenerating}
              />
            </div>
          )}
          
          {!readmeContent && !isGenerating && repositoryUrl && (
            <div className="empty-state">
              <p>Click "Generate" to create your README</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Editor;