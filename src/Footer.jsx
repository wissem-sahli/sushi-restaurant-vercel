import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <div 
      className="footer-container"
      style={{clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)"}}
    >
      <div className="footer-content">
        <Content />
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-wrapper">
      <Section1 />
      <Section2 />
    </div>
  );
}

const Section1 = () => {
  return (
    <div>
      <Links />
    </div>
  );
};

const Section2 = () => {
  return (
    <div className="section2-container" style={{color:'rgb(32, 18, 7)'}}>
      <h1 className="main-heading">My Sushi</h1>
      <p>©copyright-2026</p>
    </div>
  );
};

const Links = () => {
  return (
    <div className="footer-nav-container">
      <div className="footer-nav-column">
        <h3 className="footer-nav-heading">quick-links</h3>
        <p>Home</p>
        <p>Menu</p>
        <p>About Us</p>
        <p>Reviews</p>
        <p>Contact</p>
      </div>

      <div className="footer-nav-column">
        <h3 className="footer-nav-heading">Menu</h3>
        <p>Sushi</p>
        <p>Nigiri</p>
        <p>Califronia Roll</p>
        <p>Maki</p>
        <p>Temaki</p>
      </div>
    </div>
  );
};