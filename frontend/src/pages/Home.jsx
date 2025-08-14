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
            <h1 className="hero-title">
              Generate Beautiful README Files
            </h1>
            <p className="hero-subtitle">
              Automatically create comprehensive README documentation for your GitHub repositories. 
              Analyze your project structure and generate professional documentation in seconds.
            </p>
            
            <div className="hero-features">
              <div className="feature">
                <span className="feature-icon">🔍</span>
                <span>Automatic Analysis</span>
              </div>
              <div className="feature">
                <span className="feature-icon">📝</span>
                <span>Multiple Templates</span>
              </div>
              <div className="feature">
                <span className="feature-icon">⚡</span>
                <span>Live Preview</span>
              </div>
              <div className="feature">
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
            <h2>Get Started</h2>
            <p>Enter your GitHub repository URL to begin generating your README</p>
            
            {isLoading ? (
              <LoadingSpinner message="Setting up your project..." />
            ) : (
              <div className="get-started-form">
                <RepoInput onSubmit={handleGetStarted} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-card-icon">🤖</div>
              <h3>Smart Analysis</h3>
              <p>Automatically detects your project's language, framework, dependencies, and structure to generate relevant documentation.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-card-icon">🎨</div>
              <h3>Beautiful Templates</h3>
              <p>Choose from multiple professionally designed templates optimized for different project types and purposes.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-card-icon">⚡</div>
              <h3>Live Preview</h3>
              <p>See your README come to life with real-time preview as you edit and customize sections.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-card-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Generated READMEs look great on all devices and platforms, from mobile to desktop.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-card-icon">🔧</div>
              <h3>Easy Customization</h3>
              <p>Edit sections, add badges, customize installation instructions, and tailor content to your needs.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-card-icon">💾</div>
              <h3>Export Ready</h3>
              <p>Download your generated README.md file or copy the markdown content directly to your repository.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;