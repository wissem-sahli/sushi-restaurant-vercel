import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const container = useRef();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div ref={container} className="hero-container" style={{ height: '100vh', overflow: 'hidden' }}>
      <motion.div 
        className="hero"
        style={{ y }}
      >
        <img src="https://res.cloudinary.com/duupou64h/image/upload/v1762793910/Sushi_hero_uvjvrm.webp" alt="Sushi"/>
        {/*
        <div className="hero-text">
          <h1 style={{ color: "beige" }}>Welcome MySushi</h1>
          <h3>Here we sell the best sushi</h3>
        </div>
        */}
      </motion.div>
    </div>
  );
}