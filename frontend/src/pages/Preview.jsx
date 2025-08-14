import React from 'react';
import { useApp } from '../contexts/AppContext';
import MarkdownPreview from '../components/MarkdownPreview';

const Preview = () => {
  const { readmeContent, repositoryUrl } = useApp();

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

  const handleCopyToClipboard = async () => {
    if (!readmeContent) return;
    
    try {
      await navigator.clipboard.writeText(readmeContent);
      // You might want to show a toast notification here
      console.log('Content copied to clipboard');
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
    }
  };

  const handleViewRaw = () => {
    const newWindow = window.open();
    newWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>README.md - Raw</title>
          <style>
            body { font-family: monospace; margin: 20px; background: #f6f8fa; }
            pre { background: white; padding: 20px; border-radius: 6px; overflow-x: auto; }
          </style>
        </head>
        <body>
          <h1>README.md</h1>
          <pre>${readmeContent.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
        </body>
      </html>
    `);
  };

  if (!readmeContent) {
    return (
      <div className="preview-page">
        <div className="preview-empty">
          <div className="empty-state">
            <div className="empty-icon">📄</div>
            <h2>No README Content</h2>
            <p>
              Generate a README first by going to the 
              <a href="/editor" className="link"> Editor</a> or 
              <a href="/" className="link"> Home</a> page.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-page">
      <div className="preview-header">
        <div className="preview-header-content">
          <div className="preview-info">
            <h1>README Preview</h1>
            {repositoryUrl && (
              <p className="preview-repo">
                Repository: <span className="repo-url">{repositoryUrl}</span>
              </p>
            )}
          </div>
          
          <div className="preview-actions">
            <button 
              onClick={handleCopyToClipboard}
              className="btn btn-outline"
              title="Copy markdown to clipboard"
            >
              📋 Copy
            </button>
            
            <button 
              onClick={handleViewRaw}
              className="btn btn-outline"
              title="View raw markdown"
            >
              📝 View Raw
            </button>
            
            <button 
              onClick={handleExport}
              className="btn btn-primary"
              title="Download README.md file"
            >
              💾 Download
            </button>
          </div>
        </div>
      </div>

      <div className="preview-content">
        <div className="preview-container">
          <MarkdownPreview
            content={readmeContent}
            showLineNumbers={false}
            fullWidth={true}
          />
        </div>
      </div>

      <div className="preview-footer">
        <div className="preview-footer-content">
          <p>
            This is how your README will look on GitHub. 
            You can <button onClick={handleExport} className="link-button">download</button> the file 
            or <button onClick={handleCopyToClipboard} className="link-button">copy the content</button> 
            to add it to your repository.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Preview;