import { useState, useEffect, useRef } from 'react'
import './App.css'
import Hero from './components/Hero'
import Navigation from './components/Nav';
import ThreeDTextPage from './components/downcompo/3Dtxt';
import Lenis from 'lenis'
import Cards from './components/downcompo/Cards';
import Gallery from './components/downcompo/Gallery';
import { ScrollVelocity } from './components/downcompo/Scrollfood';
import Review from './components/Reviews';
import Contact from './components/Contact';
import Footer from './Footer';
import { color } from 'framer-motion';


function App() {
  useEffect(() => {
    const lenis = new Lenis()
    
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    
    requestAnimationFrame(raf)
    
    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Navigation />
      <Hero />
      <ThreeDTextPage />
      <Cards />
      <Gallery />

         
      <ScrollVelocity
      texts={['Sushi - Nigiri - Maki - Temaki - California Roll - Uramaki - Chiraishi -','Sushi - Nigiri - Maki - Temaki - California Roll - Uramaki - Chiraishi -']} 
      className="custom-scroll-text"
      />

      <Review />

      <Contact />

      
      <Footer />
    </>
  )
}

export default App