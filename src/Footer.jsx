// Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <div className="footer-wrapper">
      <div className="footer-offset">
        <div className="footer-sticky">
          <div className="footer-content">
            <div className="footer-section">
              <Nav />
            </div>
            <div className="footer-bottom">
              <h1 className="footer-title">Sticky Footer</h1>
              <p className="footer-copyright">©copyright</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Nav = () => {
  return (
    <div className="footer-nav">
      <div className="nav-column">
        <h3 className="nav-heading">About</h3>
        <p>Home</p>
        <p>Projects</p>
        <p>Our Mission</p>
        <p>Contact Us</p>
      </div>
      <div className="nav-column">
        <h3 className="nav-heading">Education</h3>
        <p>News</p>
        <p>Learn</p>
        <p>Certification</p>
        <p>Publications</p>
      </div>
    </div>
  );
};

export default Footer;