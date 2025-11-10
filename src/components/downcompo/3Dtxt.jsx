import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from "framer-motion";

const Text3D = ({ 
  primary, 
  secondary, 
  primaryColor = 'white', 
  secondaryColor = 'black', 
  fontSize = "clamp(7rem, 8vh, 3rem)",
  fontWeight = 700 
}) => {
  return (
    <div className="text-container">
      <p 
        className="primary" 
        style={{ 
          color: primaryColor, 
          fontSize, 
          fontWeight,
          lineHeight: fontSize,
          margin: 0,
          transition: 'all 0.4s'
        }}
      >
        {primary}
      </p>
      <p 
        className="secondary" 
        style={{ 
          color: secondaryColor, 
          fontSize, 
          fontWeight,
          lineHeight: fontSize,
          margin: 0,
          transform: 'rotateX(-90deg) translateY(3.5vw)',
          transformOrigin: 'bottom center',
          position: 'absolute',
          top: 0,
          opacity: 0
        }}
      >
        {secondary}
      </p>
    </div>
  );
};

const ThreeDTextPage = () => {
  const container = useRef();
  const planeRef = useRef(null);
  const maxRotate = 45;

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  const handleMouseMove = (e) => {
    if (!planeRef.current) return;
    
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    const perspective = window.innerWidth * 4;
    const rotateX = maxRotate * x - maxRotate / 2;
    const rotateY = (maxRotate * y - maxRotate / 2) * -1;
    
    planeRef.current.style.transform = `perspective(${perspective}px) rotateX(${rotateY}deg) rotateY(${rotateX}deg)`;
  };

  return (
    <motion.div 
      ref={container}
      className='Whyus'
      style={{
        height: '100vh',
        display: 'flex',
        backgroundColor: 'salmon',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        y
      }} 
      onMouseMove={handleMouseMove}
    >
      <div 
        ref={planeRef} 
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          position: 'absolute',
          transformStyle: 'preserve-3d',
        }}
      >
        <Text3D 
          primary="Why" 
          secondary="Why" 
          primaryColor="white" 
          secondaryColor="black" 
        />
        <Text3D 
          primary="Buy" 
          secondary="Buy" 
          primaryColor="white" 
          secondaryColor="black" 
        />
        <Text3D 
          primary="From" 
          secondary="From" 
          primaryColor="white" 
          secondaryColor="black" 
        />
        <Text3D 
          primary="Us ?" 
          secondary="Us ?" 
          primaryColor="white" 
          secondaryColor="black" 
        />
      </div>
      
      {/* Embedded CSS for hover effects */}
      <style>{`
        .text-container {
          position: relative;
          cursor: pointer;
          transition: transform 0.8s;
          transform-style: preserve-3d;
        }
        
        .text-container:hover {
          transform: rotateX(90deg);
        }
        
        .text-container:hover .primary {
          transform: translateY(-100%);
          opacity: 0;
        }
        
        .text-container:hover .secondary {
          opacity: 1 !important;
        
        @media (max-width:800px){
          .whyus p{
            font-size:10vh !important;
          }
        }

        }
      `}</style>
    </motion.div>
  );
};

export default ThreeDTextPage;