import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// Animation variants
const transition = { duration: 1, ease: [0.76, 0, 0.24, 1] };

const opacity = {
  initial: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0.35 } },
  closed: { opacity: 0, transition: { duration: 0.35 } }
};

const height = {
  initial: { height: 0 },
  enter: { height: "auto", transition },
  exit: { height: 0, transition }
};

const background = {
  initial: { height: 0 },
  open: { height: "100vh", transition },
  closed: { height: 0, transition }
};

const blur = {
  initial: { filter: "blur(0px)", opacity: 1 },
  open: { filter: "blur(4px)", opacity: 0.6, transition: { duration: 0.3 } },
  closed: { filter: "blur(0px)", opacity: 1, transition: { duration: 0.3 } }
};

const translate = {
  initial: { y: "100%", opacity: 0 },
  enter: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay: i[0] }
  }),
  exit: (i) => ({
    y: "100%",
    opacity: 0,
    transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: i[1] }
  })
};

// Navigation links data
const links = [
  { title: "Home", href: "/", src: "https://res.cloudinary.com/duupou64h/image/upload/v1762452744/Gemini_home_ufyi5y.webp" },
  { title: "Menu", href: "/menu", src: "https://res.cloudinary.com/duupou64h/image/upload/v1762452745/Gemini_menu_vzgbgw.webp" },
  { title: "About Us", href: "/about", src: "https://res.cloudinary.com/duupou64h/image/upload/v1762452741/Gemini_about_svdfng.webp" },
  { title: "Contact", href: "/contact", src: "https://res.cloudinary.com/duupou64h/image/upload/v1762452742/Gemini_contact_bmnuhs.webp" },
];

// Body Component
function Body({ links, selectedLink, setSelectedLink, onClose }) {
  const getChars = (word) => {
    let chars = [];
    word.split("").forEach((char, i) => {
      chars.push(
        <motion.span 
          custom={[i * 0.02, (word.length - i) * 0.01]} 
          variants={translate} 
          initial="initial" 
          animate="enter" 
          exit="exit" 
          key={char + i}
        >
          {char}
        </motion.span>
      );
    });
    return chars;
  };

  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e, href) => {
    e.preventDefault();
    try {
      const url = new URL(href, window.location.origin);
      const targetPath = url.pathname;

      // Close nav immediately
      if (typeof onClose === 'function') onClose();

      // If target path is the same as current page -> smooth scroll after navigating (update search if any)
      if (targetPath === location.pathname) {
        navigate(href);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Different page -> navigate then jump to top (no smooth)
        navigate(href);
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
      }
    } catch (err) {
      // fallback
      if (typeof onClose === 'function') onClose();
      navigate(href);
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
    }
  };

  return (
    <div className="nav-body">
      {links.map((link, index) => {
        const { title, href } = link;
        return (
          <a key={`l_${index}`} href={href} onClick={(e) => handleClick(e, href)}>
            <motion.p 
              onMouseOver={() => { setSelectedLink({ isActive: true, index }); }} 
              onMouseLeave={() => { setSelectedLink({ isActive: false, index }); }} 
              variants={blur} 
              animate={selectedLink.isActive && selectedLink.index !== index ? "open" : "closed"}
            >
              {getChars(title)}
            </motion.p>
          </a>
        );
      })}
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <div className="nav-footer">
      <ul>
        <motion.li custom={[0.3, 0]} variants={translate} initial="initial" animate="enter" exit="exit">
          <span>Made by:</span>Wissem Sahli
        </motion.li>
      </ul>
      <ul>
        <motion.li custom={[0.3, 0]} variants={translate} initial="initial" animate="enter" exit="exit">
          <span>Typography:</span> Google Fonts
        </motion.li>
      </ul>
      <ul>
        <motion.li custom={[0.3, 0]} variants={translate} initial="initial" animate="enter" exit="exit">
          <span>Images:</span> ChatGPT-Sora
        </motion.li>
      </ul>
      <ul>
        <motion.li custom={[0.3, 0]} variants={translate} initial="initial" animate="enter" exit="exit">
          Privacy Policy
        </motion.li>
        <motion.li custom={[0.3, 0]} variants={translate} initial="initial" animate="enter" exit="exit">
          Terms & Conditions
        </motion.li>
      </ul>
    </div>
  );
}

// Image Component
function Image({ src, isActive }) {
  return (
    <div className={`nav-image ${isActive ? 'active' : ''}`}>
      <img src={src} alt="Navigation preview" />
    </div>
  );
}

// Nav Component (the expanded navigation)
function Nav({ onClose }) {
  const [selectedLink, setSelectedLink] = useState({ isActive: false, index: 0 });

  return (
    <motion.div variants={height} initial="initial" animate="enter" exit="exit" className="nav-container">
      <div className="nav-wrapper">
        <div className="nav-content">
          <Body links={links} selectedLink={selectedLink} setSelectedLink={setSelectedLink} onClose={onClose} />
          <Footer />
        </div>
        <Image src={links[selectedLink.index].src} isActive={selectedLink.isActive} />
      </div>
    </motion.div>
  );
}

// Main Navigation Component
function Navigation() {
  const [isActive, setIsActive] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { items } = useCart();

  return (
    <div className="navigation-header">
      <div className="nav-bar">
        <Link to="/">My Sushi</Link>
        <div onClick={() => { setIsActive(!isActive); }} className="nav-toggle">
          <div className={`nav-burger ${isActive ? 'active' : ''}`}></div>
          <div className="nav-label">
            <motion.p variants={opacity} animate={!isActive ? "open" : "closed"}>Nav</motion.p>
            <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>Close</motion.p>
          </div>
        </div>
        <motion.div variants={opacity} animate={!isActive ? "open" : "closed"} className="nav-shop">
          <p
            className="shop-text"
            role="button"
            tabIndex={0}
            onClick={() => {
              // close nav then navigate to menu with same scroll semantics as links
              setIsActive(false);
              if (location.pathname === '/menu') {
                navigate('/menu');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                navigate('/menu');
                setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
              }
            }}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); } }}
          >Menu</p>
          <div
            className="nav-cart"
            role="button"
            tabIndex={0}
            onClick={() => {
              setIsActive(false);
              if (location.pathname === '/cart') {
                navigate('/cart');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                navigate('/cart');
                setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
              }
            }}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); } }}
          >
            <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.66602 1.66667H2.75449C2.9595 1.66667 3.06201 1.66667 3.1445 1.70437C3.2172 1.73759 3.2788 1.79102 3.32197 1.85829C3.37096 1.93462 3.38546 2.0361 3.41445 2.23905L3.80887 5M3.80887 5L4.68545 11.4428C4.79669 12.2604 4.85231 12.6692 5.04777 12.977C5.22 13.2481 5.46692 13.4637 5.75881 13.5978C6.09007 13.75 6.50264 13.75 7.32777 13.75H14.4593C15.2448 13.75 15.6375 13.75 15.9585 13.6087C16.2415 13.4841 16.4842 13.2832 16.6596 13.0285C16.8585 12.7397 16.9319 12.3539 17.0789 11.5823L18.1819 5.79141C18.2337 5.51984 18.2595 5.38405 18.222 5.27792C18.1892 5.18481 18.1243 5.1064 18.039 5.05668C17.9417 5 17.8035 5 17.527 5H3.80887ZM8.33268 17.5C8.33268 17.9602 7.95959 18.3333 7.49935 18.3333C7.03911 18.3333 6.66602 17.9602 6.66602 17.5C6.66602 17.0398 7.03911 16.6667 7.49935 16.6667C7.95959 16.6667 8.33268 17.0398 8.33268 17.5ZM14.9993 17.5C14.9993 17.9602 14.6263 18.3333 14.166 18.3333C13.7058 18.3333 13.3327 17.9602 13.3327 17.5C13.3327 17.0398 13.7058 16.6667 14.166 16.6667C14.6263 16.6667 14.9993 17.0398 14.9993 17.5Z" stroke="#4D3D30" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <p>Cart({items.length})</p>
          </div>
        </motion.div>
      </div>
      <motion.div variants={background} initial="initial" animate={isActive ? "open" : "closed"} className="nav-backdrop" onClick={() => setIsActive(false)}></motion.div>
      <AnimatePresence mode="wait">
        {isActive && <Nav onClose={() => setIsActive(false)} />}
      </AnimatePresence>

      <style>{`
        /* Navigation Header Styles */
        .navigation-header {
          background-color: black;
          position: fixed;
          width: 100%;
          box-sizing: border-box;
          padding: 10px;
          z-index: 1000;
          top: 0;
          left: 0;
        }
        
        .nav-backdrop {
          background-color: white;
          opacity: 0.5;
          height: 100%;
          width: 100%;
          position: absolute;
          left: 0;
          top: 100%;
        }
        
        .nav-bar {
          display: flex;
          justify-content: center;
          text-transform: uppercase;
          font-size: 12px;
          font-weight: 400;
          position: relative;
          color : white;
        }
        
        .nav-bar a{
          color:white !important;
        }
        .nav-bar p {
          margin: 0px;
        }
        
        .nav-bar a {
          text-decoration: none;
          color: black;
          position: absolute;
          left: 0;
        }
        
        .nav-shop {
          display: flex;
          gap: 30px;
          position: absolute;
          right: 0;
        }
        
        .shop-text {
          display: none;
        }
        
        .nav-toggle, .nav-cart {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
        }
        
        .nav-label {
          position: relative;
          display: flex;
          align-items: center;
        }
        
        .nav-label p:nth-of-type(2) {
          position: absolute;
          opacity: 0;
        }
        
        .nav-burger {
          width: 22.5px;
          position: relative;
          pointer-events: none;
        }
        
        .nav-burger::after, .nav-burger::before {
          content: "";
          height: 1px;
          width: 100%;
          background-color: white;
          position: relative;
          display: block;
          transition: all 1s cubic-bezier(0.76, 0, 0.24, 1);
        }
        
        .nav-burger::after {
          top: -4px;
        }
        
        .nav-burger::before {
          top: 4px;
        }
        
        .nav-burger.active::after {
          transform: rotate(45deg);
          top: -1px;
        }
        
        .nav-burger.active::before {
          transform: rotate(-45deg);
          top: 1px;
        }
        
        /* Navigation Container Styles */
        .nav-container {
          overflow: hidden;
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background-color: #f4f0ea;
          z-index: 100;
        }
        
        .nav-wrapper {
          display: flex;
          gap: 50px;
          margin-bottom: 80px;
          padding: 20px;
        }
        
        .nav-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        
        /* Body Styles */
        .nav-body {
          display: flex;
          flex-wrap: wrap;
          margin-top: 40px;
        }
        
        .nav-body a {
          color: black;
          text-decoration: none;
          text-transform: uppercase;
        }
        
        .nav-body p {
          margin: 0px;
          display: flex;
          overflow: hidden;
          font-size: 32px;
          padding-right: 30px;
          padding-top: 10px;
          font-weight: 300;
        }
        
        /* Footer Styles */
        .nav-footer {
          display: flex;
          align-items: flex-end;
          flex-wrap: wrap;
          font-size: 12px;
          text-transform: uppercase;
          margin-top: 40px;
        }
        
        .nav-footer ul {
          width: 50%;
          margin-top: 10px;
          overflow: hidden;
          list-style-type: none;
          padding: 0;
        }
        
        .nav-footer li span {
          color: #9f9689;
        }
        
        .nav-footer li {
          color: black;
        }
        
        /* Image Styles */
        .nav-image {
          opacity: 0;
          transition: opacity 0.3s ease;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          display: flex;
          margin-right: 5%;
        }
        
        .nav-image.active {
          opacity: 1;
        }
        
        .nav-image img {
          max-width: 300px;
          height: auto;
        }
        
        /* Media Queries */
        @media only screen and (min-width: 600px) {
          .navigation-header {
            padding: 20px;
          }
          
          .nav-bar {
            font-size: 15px;
          }
          
          .shop-text {
            display: block;
            cursor: pointer;
          }
        }
        
        @media only screen and (min-width: 1000px) {
          .nav-wrapper {
            margin-bottom: 0px;
            justify-content: space-between;
          }
          
          .nav-body {
            max-width: 1200px;
            margin-top: 80px;
          }
          
          .nav-body p {
            font-size: 5vw;
            padding-right: 2vw;
          }
          
          .nav-footer {
            justify-content: space-between;
          }
          
          .nav-footer ul {
            width: auto;
          }
          .nav-cart svg path {
            stroke: white; 
          }
        }
      `}</style>
    </div>
  );
}

export default Navigation;