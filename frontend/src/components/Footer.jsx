import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} README Generator</p>
      </div>
    </footer>
  );
};

export default Footer;