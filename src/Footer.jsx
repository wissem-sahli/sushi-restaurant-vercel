import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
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

      <div className='footer-social'>
        <h3 className="footer-nav-heading">Follow Us : </h3>
        <a href='https://www.instagram.com/_wissem_sahli_/' target='_blank' rel="noopener noreferrer">
          <ion-icon name="logo-instagram"></ion-icon>
          <span>Instagram</span>
        </a>
        <a href='https://www.facebook.com/wiss.sahli' target='_blank' rel="noopener noreferrer">
          <ion-icon name="logo-facebook"></ion-icon>
          <span>Facebook</span>
        </a>
        <a href='https://www.twitter.com' target='_blank' rel="noopener noreferrer">
          <ion-icon name="logo-tiktok"></ion-icon>
          <span>TikTok</span>
        </a>
      </div>
      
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
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (href) => {
    try {
      const url = new URL(href, window.location.origin);
      const targetPath = url.pathname;
      if (targetPath === location.pathname) {
        navigate(href);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(href);
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
      }
    } catch (err) {
      navigate(href);
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
    }
  };

  return (
    <div className="footer-nav-container">
      <div className="footer-nav-column">
        <h3 className="footer-nav-heading">Quick Links</h3>
        <p onClick={() => handleNav('/')}>Home</p>
        <p onClick={() => handleNav('/menu')}>Menu</p>
        <p onClick={() => handleNav('/about')}>About Us</p>
        <p onClick={() => handleNav('/#reviews')}>Reviews</p>
        <p onClick={() => handleNav('/contact')}>Contact</p>
      </div>

      <div className="footer-nav-column">
        <h3 className="footer-nav-heading">Menu</h3>
        <p onClick={() => handleNav('/menu?search=sushi')}>Sushi</p>
        <p onClick={() => handleNav('/menu?search=Nigiri')}>Nigiri</p>
        <p onClick={() => handleNav('/menu?search=California')}>Califronia Roll</p>
        <p onClick={() => handleNav('/menu?search=Maki')}>Maki</p>
        <p onClick={() => handleNav('/menu?search=Temaki')}>Temaki</p>
      </div>
    </div>
  );
};