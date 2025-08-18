import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import RepoInput from '../components/RepoInput';
import TemplateSelector from '../components/TemplateSelector';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const navigate = useNavigate();
  const { setRepositoryUrl, setSelectedTemplate } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const handleGetStarted = async (repoUrl, template) => {
    setIsLoading(true);
    
    try {
      setRepositoryUrl(repoUrl);
      setSelectedTemplate(template);
      
      // Navigate to editor
      navigate('/editor');
    } catch (error) {
      console.error('Error starting:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title animate-slide-up">
              Generate Beautiful README Files
            </h1>
            <p className="hero-subtitle animate-slide-up animate-delay-1">
              Automatically create comprehensive README documentation for your GitHub repositories. 
              Analyze your project structure and generate professional documentation in seconds.
            </p>
            
            <div className="hero-features">
              <div className="feature animate-slide-up animate-delay-2">
                <span className="feature-icon">🔍</span>
                <span>Automatic Analysis</span>
              </div>
              <div className="feature animate-slide-up animate-delay-3">
                <span className="feature-icon">📝</span>
                <span>Multiple Templates</span>
              </div>
              <div className="feature animate-slide-up animate-delay-2">
                <span className="feature-icon">⚡</span>
                <span>Live Preview</span>
              </div>
              <div className="feature animate-slide-up animate-delay-1">
                <span className="feature-icon">🎨</span>
                <span>Customizable</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="get-started">
        <div className="get-started-container">
          <div className="get-started-content">
            <h2 className="animate-slide-up">Get Started</h2>
            <p className="animate-slide-up animate-delay-1">Enter your GitHub repository URL to begin generating your README</p>
            
            {isLoading ? (
              <LoadingSpinner message="Setting up your project..." />
            ) : (
              <div className="get-started-form animate-slide-up animate-delay-2">
                <RepoInput onSubmit={handleGetStarted} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="templates-section">
        <div className="templates-container">
          <h2 className="animate-slide-up">Choose a Template</h2>
          <p className="animate-slide-up animate-delay-1">Select from our curated collection of professional README templates</p>
          
          <div className="templates-grid animate-slide-up animate-delay-2">
            <div className="template-card">
              <div className="template-preview">📋</div>
              <h3>Basic</h3>
              <p>Simple and clean template for general projects</p>
              <div className="template-tags">
                <span className="tag">General</span>
                <span className="tag">Simple</span>
              </div>
            </div>
            
            <div className="template-card featured">
              <div className="template-preview">⚡</div>
              <h3>Professional</h3>
              <p>Comprehensive template with all essential sections</p>
              <div className="template-tags">
                <span className="tag">Popular</span>
                <span className="tag">Complete</span>
              </div>
            </div>
            
            <div className="template-card">
              <div className="template-preview">🚀</div>
              <h3>Startup</h3>
              <p>Perfect for innovative projects and startups</p>
              <div className="template-tags">
                <span className="tag">Modern</span>
                <span className="tag">Bold</span>
              </div>
            </div>
            
            <div className="template-card">
              <div className="template-preview">🔬</div>
              <h3>Research</h3>
              <p>Academic and research-oriented documentation</p>
              <div className="template-tags">
                <span className="tag">Academic</span>
                <span className="tag">Detailed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-links">
        <div className="quick-links-container">
          <h2 className="animate-slide-up">Quick Links</h2>
          <div className="quick-links-grid">
            <a href="/editor" className="quick-link-card animate-slide-up animate-delay-1">
              <div className="quick-link-icon">✨</div>
              <h3>Create README</h3>
              <p>Start generating your README file</p>
            </a>
            
            <a href="/templates" className="quick-link-card animate-slide-up animate-delay-2">
              <div className="quick-link-icon">🎨</div>
              <h3>Browse Templates</h3>
              <p>Explore all available templates</p>
            </a>
            
            <a href="/preview" className="quick-link-card animate-slide-up animate-delay-3">
              <div className="quick-link-icon">👀</div>
              <h3>Preview Mode</h3>
              <p>See how your README looks</p>
            </a>
          </div>
        </div>
      </section>

      <section className="resources">
        <div className="resources-container">
          <h2 className="animate-slide-up">Resources</h2>
          <div className="resources-grid">
            <div className="resource-category animate-slide-up animate-delay-1">
              <h3>📚 Documentation</h3>
              <ul>
                <li><a href="#">Getting Started Guide</a></li>
                <li><a href="#">Template Customization</a></li>
                <li><a href="#">Markdown Syntax</a></li>
                <li><a href="#">Best Practices</a></li>
              </ul>
            </div>
            
            <div className="resource-category animate-slide-up animate-delay-2">
              <h3>🛠️ Tools & Tips</h3>
              <ul>
                <li><a href="#">Badge Generator</a></li>
                <li><a href="#">License Selector</a></li>
                <li><a href="#">Contributing Guidelines</a></li>
                <li><a href="#">Code of Conduct</a></li>
              </ul>
            </div>
            
            <div className="resource-category animate-slide-up animate-delay-3">
              <h3>🔗 External Links</h3>
              <ul>
                <li><a href="https://github.com" target="_blank" rel="noopener">GitHub</a></li>
                <li><a href="https://shields.io" target="_blank" rel="noopener">Shields.io</a></li>
                <li><a href="https://choosealicense.com" target="_blank" rel="noopener">Choose a License</a></li>
                <li><a href="https://commonmark.org" target="_blank" rel="noopener">CommonMark</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;