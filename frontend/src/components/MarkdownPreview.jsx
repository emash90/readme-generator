import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

const MarkdownPreview = ({ 
  content = '', 
  loading = false, 
  showLineNumbers = false,
  fullWidth = false,
  className = ''
}) => {
  const components = {
    code({ node, inline, className: codeClassName, children, ...props }) {
      const match = /language-(\w+)/.exec(codeClassName || '');
      const language = match ? match[1] : '';
      
      return !inline && language ? (
        <SyntaxHighlighter
          style={tomorrow}
          language={language}
          PreTag="div"
          showLineNumbers={showLineNumbers}
          wrapLines={true}
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      ) : (
        <code className={`inline-code ${codeClassName || ''}`} {...props}>
          {children}
        </code>
      );
    },
    
    // Custom link rendering to handle external links
    a({ node, href, children, ...props }) {
      const isExternal = href && (href.startsWith('http') || href.startsWith('https'));
      
      return (
        <a 
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="markdown-link"
          {...props}
        >
          {children}
        </a>
      );
    },

    // Custom heading rendering with anchor links
    h1({ children }) {
      const id = String(children).toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      return <h1 id={id} className="markdown-h1">{children}</h1>;
    },
    
    h2({ children }) {
      const id = String(children).toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      return <h2 id={id} className="markdown-h2">{children}</h2>;
    },
    
    h3({ children }) {
      const id = String(children).toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      return <h3 id={id} className="markdown-h3">{children}</h3>;
    },

    // Custom table styling
    table({ children }) {
      return <div className="table-wrapper"><table className="markdown-table">{children}</table></div>;
    },

    // Custom blockquote styling
    blockquote({ children }) {
      return <blockquote className="markdown-blockquote">{children}</blockquote>;
    },

    // Custom list styling
    ul({ children }) {
      return <ul className="markdown-ul">{children}</ul>;
    },
    
    ol({ children }) {
      return <ol className="markdown-ol">{children}</ol>;
    },
  };

  if (loading) {
    return (
      <div className={`markdown-preview loading ${fullWidth ? 'full-width' : ''} ${className}`}>
        <div className="preview-loading">
          <div className="loading-skeleton">
            <div className="skeleton-line skeleton-title"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line skeleton-short"></div>
            <div className="skeleton-line skeleton-title"></div>
            <div className="skeleton-line"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className={`markdown-preview empty ${fullWidth ? 'full-width' : ''} ${className}`}>
        <div className="preview-empty">
          <div className="empty-icon">📄</div>
          <h3>No content to preview</h3>
          <p>Generate or enter markdown content to see the preview</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`markdown-preview ${fullWidth ? 'full-width' : ''} ${className}`}>
      <div className="preview-header">
        <h3 className="preview-title">Preview</h3>
        <div className="preview-actions">
          <span className="preview-info">
            {content.length} characters
          </span>
        </div>
      </div>
      
      <div className="preview-content">
        <ReactMarkdown 
          components={components}
          className="markdown-content"
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default MarkdownPreview;