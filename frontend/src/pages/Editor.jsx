import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { useApi } from '../hooks/useApi';
import LoadingSpinner from '../components/LoadingSpinner';
import RepoInput from '../components/RepoInput';
import TemplateSelector from '../components/TemplateSelector';
import SectionEditor from '../components/SectionEditor';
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
  const [activeSection, setActiveSection] = useState('header');
  const [showPreview, setShowPreview] = useState(true);
  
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
        <LoadingSpinner 
          size="large" 
          message="Analyzing your repository..." 
          overlay={true}
        />
      </div>
    );
  }

  return (
    <div className="editor-page">
      <div className="editor-header">
        <div className="editor-header-content">
          <h1>README Editor</h1>
          
          <div className="editor-controls">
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
                {isGenerating ? 'Generating...' : 'Generate README'}
              </button>
              
              <button 
                onClick={handleExport}
                disabled={!readmeContent}
                className="btn btn-secondary"
              >
                Export
              </button>
              
              <button 
                onClick={() => setShowPreview(!showPreview)}
                className="btn btn-outline"
              >
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`editor-content ${showPreview ? 'split-view' : 'full-editor'}`}>
        <div className="editor-panel">
          <div className="editor-sidebar">
            <h3>Sections</h3>
            <div className="section-list">
              {['header', 'installation', 'usage', 'api', 'contributing', 'license'].map(section => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`section-btn ${activeSection === section ? 'active' : ''}`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          <div className="editor-main">
            {analysisResult && (
              <SectionEditor
                section={activeSection}
                analysisResult={analysisResult}
                content={readmeContent}
                onChange={setReadmeContent}
              />
            )}
          </div>
        </div>

        {showPreview && (
          <div className="preview-panel">
            <MarkdownPreview
              content={readmeContent}
              loading={isGenerating}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Editor;