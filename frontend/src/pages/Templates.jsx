import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { useApi } from '../hooks/useApi';
import LoadingSpinner from '../components/LoadingSpinner';

const Templates = () => {
  const navigate = useNavigate();
  const { setSelectedTemplate } = useApp();
  const { apiCall } = useApi();
  
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplateId, setSelectedTemplateId] = useState('default');

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const result = await apiCall('get', '/templates');
      setTemplates(result.templates || []);
    } catch (error) {
      console.error('Failed to fetch templates:', error);
      // Set default templates as fallback
      setTemplates([
        {
          name: 'default',
          info: {
            name: 'Default',
            description: 'A comprehensive README template suitable for most projects',
            features: ['Project description', 'Installation', 'Usage', 'Contributing', 'License']
          }
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTemplate = (templateName) => {
    setSelectedTemplate(templateName);
    setSelectedTemplateId(templateName);
  };

  const handleUseTemplate = () => {
    navigate('/editor');
  };

  if (loading) {
    return (
      <div className="templates-page">
        <LoadingSpinner size="large" message="Loading templates..." overlay={true} />
      </div>
    );
  }

  return (
    <div className="templates-page">
      <div className="templates-header">
        <div className="templates-header-content">
          <h1>README Templates</h1>
          <p>
            Choose from our collection of professionally designed README templates. 
            Each template is optimized for different project types and includes 
            the most relevant sections for your documentation needs.
          </p>
        </div>
      </div>

      <div className="templates-content">
        <div className="templates-grid">
          {templates.map((template) => {
            const info = template.info || {};
            const isSelected = selectedTemplateId === template.name;
            
            return (
              <div
                key={template.name}
                className={`template-card ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSelectTemplate(template.name)}
              >
                <div className="template-card-header">
                  <h3 className="template-title">{info.name || template.name}</h3>
                  {isSelected && (
                    <div className="template-selected-badge">
                      ✓ Selected
                    </div>
                  )}
                </div>
                
                <div className="template-card-content">
                  <p className="template-description">
                    {info.description || 'A README template for your project.'}
                  </p>
                  
                  {info.features && info.features.length > 0 && (
                    <div className="template-features">
                      <h4>Includes:</h4>
                      <ul className="features-list">
                        {info.features.map((feature, index) => (
                          <li key={index} className="feature-item">
                            <span className="feature-bullet">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                
                <div className="template-card-footer">
                  <div className="template-category">
                    {info.category || 'General'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {selectedTemplateId && (
          <div className="template-actions">
            <div className="actions-content">
              <div className="selected-template-info">
                <h3>Selected Template: {templates.find(t => t.name === selectedTemplateId)?.info?.name || selectedTemplateId}</h3>
                <p>Ready to use this template for your README generation.</p>
              </div>
              
              <button 
                onClick={handleUseTemplate}
                className="btn btn-primary btn-large"
              >
                Use This Template
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="templates-info">
        <div className="info-content">
          <h2>About Templates</h2>
          <div className="info-grid">
            <div className="info-item">
              <h3>🎨 Customizable</h3>
              <p>All templates can be fully customized to match your project's needs. Edit sections, add content, and personalize your documentation.</p>
            </div>
            
            <div className="info-item">
              <h3>📱 Responsive</h3>
              <p>Templates are designed to look great on all platforms - GitHub, GitLab, mobile devices, and more.</p>
            </div>
            
            <div className="info-item">
              <h3>🔄 Auto-Generated</h3>
              <p>Content is automatically generated based on your repository analysis, including dependencies, frameworks, and project structure.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Templates;