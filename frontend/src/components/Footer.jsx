import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>README Generator</h3>
            <p>Generate beautiful README files for your GitHub repositories automatically.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/editor" className="footer-link">Editor</a></li>
              <li><a href="/templates" className="footer-link">Templates</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><a href="https://github.com/emash90/readme-generator" className="footer-link" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" className="footer-link" target="_blank" rel="noopener noreferrer">README Guide</a></li>
              <li><a href="https://www.markdownguide.org/" className="footer-link" target="_blank" rel="noopener noreferrer">Markdown Guide</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} README Generator. Built with ❤️ using React & NestJS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;