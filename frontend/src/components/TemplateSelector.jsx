import React from 'react';

const TemplateSelector = ({ 
  selectedTemplate = 'default', 
  onSelect, 
  compact = false 
}) => {
  const templates = [
    {
      id: 'default',
      name: 'Default',
      description: 'A comprehensive template suitable for most projects',
      features: ['Project overview', 'Installation', 'Usage', 'Contributing', 'License'],
      icon: '📄',
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'A clean, simple template with essential sections only',
      features: ['Basic overview', 'Quick start', 'Usage'],
      icon: '📋',
    },
    {
      id: 'detailed',
      name: 'Detailed',
      description: 'Comprehensive documentation with all sections',
      features: ['Full documentation', 'API docs', 'Examples', 'FAQ'],
      icon: '📚',
    },
    {
      id: 'api',
      name: 'API Project',
      description: 'Specialized for REST APIs and backend services',
      features: ['Endpoints', 'Authentication', 'Examples', 'Rate limiting'],
      icon: '🔌',
    },
    {
      id: 'library',
      name: 'Library',
      description: 'Perfect for libraries and reusable packages',
      features: ['Installation', 'API reference', 'Examples', 'TypeScript'],
      icon: '📦',
    },
    {
      id: 'cli',
      name: 'CLI Tool',
      description: 'Designed for command-line interface tools',
      features: ['Installation', 'Commands', 'Options', 'Examples'],
      icon: '⌨️',
    },
  ];

  if (compact) {
    return (
      <select
        value={selectedTemplate}
        onChange={(e) => onSelect(e.target.value)}
        className="template-select-compact"
      >
        {templates.map(template => (
          <option key={template.id} value={template.id}>
            {template.name}
          </option>
        ))}
      </select>
    );
  }

  return (
    <div className="template-selector">
      <div className="template-selector-header">
        <h3>Choose a Template</h3>
        <p>Select the template that best fits your project type</p>
      </div>

      <div className="templates-grid">
        {templates.map(template => (
          <div
            key={template.id}
            className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
            onClick={() => onSelect(template.id)}
          >
            <div className="template-card-header">
              <div className="template-icon">{template.icon}</div>
              <div className="template-info">
                <h4 className="template-name">{template.name}</h4>
                <p className="template-description">{template.description}</p>
              </div>
            </div>

            <div className="template-features">
              <ul className="features-list">
                {template.features.map((feature, index) => (
                  <li key={index} className="feature-item">
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {selectedTemplate === template.id && (
              <div className="selected-indicator">
                <span className="selected-check">✓ Selected</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;