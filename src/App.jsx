import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import './App.css';

import Navigation from './components/Nav';
import Home from './pages/Home';
import Menu from './pages/Menu.jsx';
import About from './pages/About';
import Contact from './components/Contact';
import Cart from './pages/Cart';
import Footer from './Footer';
import PixelTransition from './components/transition';
import { CartProvider } from './context/CartContext';

import SushiLoader from './Loading';

function App() {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayLocation, setDisplayLocation] = useState(location);
  const [pendingLocation, setPendingLocation] = useState(null);

  useEffect(() => {
    const lenis = new Lenis()
    // expose instance so pages/components can pause/resume the global smooth scroller
    try { window.lenis = lenis; window.lenisPaused = false; } catch (e) {}

    function raf(time) {
      // allow components to temporarily pause Lenis by setting window.lenisPaused = true
      try {
        if (!window.lenisPaused) lenis.raf(time)
      } catch (e) {
        lenis.raf(time)
      }
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      try { window.lenisPaused = false; delete window.lenis } catch (e) {}
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    // When user navigates, start the transition overlay and store the target location
    if (location !== displayLocation) {
      setPendingLocation(location);
      setIsTransitioning(true);
    }
  }, [location, displayLocation]);

  // Pause global Lenis scroller while transition is active to avoid scroll glitches
  useEffect(() => {
    try { if (window && typeof window.lenisPaused !== 'undefined') window.lenisPaused = isTransitioning } catch (e) {}
  }, [isTransitioning]);

  return (
    <>
    <SushiLoader /> 
    <CartProvider>
      <Navigation />
      <main className="main-content">
        <PixelTransition 
          isActive={isTransitioning}
          // Called when overlay fully covers the page (we now swap the route here)
          onCovered={() => {
            if (pendingLocation) {
              setDisplayLocation(pendingLocation);
              setPendingLocation(null);
            }
          }}
          // Called when the whole transition (enter+hold+exit) completes
          onTransitionComplete={() => {
            setIsTransitioning(false);
          }}
        >
          <AnimatePresence mode="wait">
            <Routes location={displayLocation} key={displayLocation.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </AnimatePresence>
        </PixelTransition>
      </main>
      <Footer />
    </CartProvider>
    </>
  )
}

export default App