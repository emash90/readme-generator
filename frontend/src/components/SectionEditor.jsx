import React, { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';

const SectionEditor = ({ 
  section, 
  analysisResult, 
  content, 
  onChange 
}) => {
  const [sectionContent, setSectionContent] = useState('');
  const debouncedContent = useDebounce(sectionContent, 500);

  useEffect(() => {
    // Extract section content from the full README content
    const extractSectionContent = () => {
      if (!content || !section) return '';
      
      const sectionPatterns = {
        header: /^#\s+.*$/m,
        installation: /## Installation[\s\S]*?(?=##|$)/i,
        usage: /## Usage[\s\S]*?(?=##|$)/i,
        api: /## API[\s\S]*?(?=##|$)/i,
        contributing: /## Contributing[\s\S]*?(?=##|$)/i,
        license: /## License[\s\S]*?(?=##|$)/i,
      };

      const pattern = sectionPatterns[section];
      if (pattern) {
        const match = content.match(pattern);
        return match ? match[0] : '';
      }
      return '';
    };

    setSectionContent(extractSectionContent());
  }, [content, section]);

  useEffect(() => {
    onChange(debouncedContent);
  }, [debouncedContent, onChange]);

  const getSectionInfo = () => {
    const sectionInfo = {
      header: {
        title: 'Project Header',
        description: 'Project title, description, and badges',
        placeholder: '# Project Name\n\nProject description goes here...',
      },
      installation: {
        title: 'Installation',
        description: 'How to install and set up the project',
        placeholder: '## Installation\n\n```bash\nnpm install\n```',
      },
      usage: {
        title: 'Usage',
        description: 'How to use the project',
        placeholder: '## Usage\n\n```javascript\nconst example = require("./example");\n```',
      },
      api: {
        title: 'API Documentation',
        description: 'API endpoints and documentation',
        placeholder: '## API\n\n### GET /api/endpoint\n\nDescription of endpoint...',
      },
      contributing: {
        title: 'Contributing',
        description: 'How others can contribute to the project',
        placeholder: '## Contributing\n\n1. Fork the repository\n2. Create your feature branch\n3. Make your changes\n4. Submit a pull request',
      },
      license: {
        title: 'License',
        description: 'Project licensing information',
        placeholder: '## License\n\nThis project is licensed under the MIT License.',
      },
    };

    return sectionInfo[section] || {
      title: 'Section',
      description: 'Edit this section',
      placeholder: '## Section\n\nContent goes here...',
    };
  };

  const getSmartSuggestions = () => {
    if (!analysisResult) return [];

    const suggestions = [];
    
    switch (section) {
      case 'installation':
        if (analysisResult.analysis?.packageManager) {
          const pm = analysisResult.analysis.packageManager.name;
          if (pm === 'npm') {
            suggestions.push('```bash\nnpm install\nnpm start\n```');
          } else if (pm === 'yarn') {
            suggestions.push('```bash\nyarn install\nyarn start\n```');
          } else if (pm === 'pip') {
            suggestions.push('```bash\npip install -r requirements.txt\n```');
          }
        }
        break;
        
      case 'usage':
        if (analysisResult.analysis?.frameworks) {
          const frameworks = analysisResult.analysis.frameworks;
          frameworks.forEach(framework => {
            if (framework.name === 'react') {
              suggestions.push('```jsx\nimport React from "react";\n\nfunction App() {\n  return <div>Hello World</div>;\n}\n```');
            }
          });
        }
        break;

      default:
        break;
    }

    return suggestions;
  };

  const info = getSectionInfo();
  const suggestions = getSmartSuggestions();

  return (
    <div className="section-editor">
      <div className="section-header">
        <h2 className="section-title">{info.title}</h2>
        <p className="section-description">{info.description}</p>
      </div>

      <div className="editor-container">
        <textarea
          value={sectionContent}
          onChange={(e) => setSectionContent(e.target.value)}
          placeholder={info.placeholder}
          className="section-textarea"
          rows={15}
        />

        {suggestions.length > 0 && (
          <div className="suggestions-panel">
            <h4>Smart Suggestions</h4>
            <p>Based on your project analysis:</p>
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => setSectionContent(prev => prev + '\n\n' + suggestion)}
                className="suggestion-btn"
              >
                Add Suggestion {index + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {analysisResult && section === 'header' && (
        <div className="analysis-info">
          <h4>Project Analysis</h4>
          <div className="analysis-details">
            <div className="detail-item">
              <strong>Languages:</strong>
              {analysisResult.analysis.languages?.map(lang => lang.name).join(', ') || 'Not detected'}
            </div>
            <div className="detail-item">
              <strong>Frameworks:</strong>
              {analysisResult.analysis.frameworks?.map(fw => fw.name).join(', ') || 'Not detected'}
            </div>
            <div className="detail-item">
              <strong>Package Manager:</strong>
              {analysisResult.analysis.packageManager?.name || 'Not detected'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SectionEditor;