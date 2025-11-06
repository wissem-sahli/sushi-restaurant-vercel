// Cards.jsx
import { useRef, useEffect } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import Lenis from 'lenis';
import './cards.css';

// Sample data - you can replace this with your own data
const projects = [
  {
    id: 1,
    title: "Taste",
    description: "Unforgettable taste crafted with passion and tradition",
    src: "https://res.cloudinary.com/duupou64h/image/upload/v1762446142/taste_jlzgku.webp",
    color: "#e5e5e5"
  },
  {
    id: 2,
    title: "Price",
    description: "Premium sushi without the premium price.",
    src: "https://res.cloudinary.com/duupou64h/image/upload/v1762446140/price_wjzlwj.webp",
    color: "#d0d0d0"
  },
  {
    id: 3,
    title: "Ingredients",
    description: "Made only with the freshest, hand-picked ingredients.",
    src: "https://res.cloudinary.com/duupou64h/image/upload/v1762446140/ingredients_dkeynm.webp",
    color: "#c5c5c5"
  },
  {
    id: 4,
    title: "Flexibility of Choice",
    description: "Your sushi, your way - endless choices for every taste.",
    src: "https://res.cloudinary.com/duupou64h/image/upload/v1762446140/flexibility_h0mpej.webp",
    color: "#b9b9b9"
  }
];

// Card component
const Card = ({i, title, description, src, url, color, progress, range, targetScale}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
 
  return (
    <div ref={container} className="card-container">
      <motion.div 
        style={{backgroundColor: color, scale, top: `calc(-5vh + ${i * 90}px)`}} 
        className="card"
      >
        <h2>{title}</h2>
        <div className="card-body">
          <div className="description">
            <p>{description}</p>
          </div>

          <div className="image-container">
            <motion.div
              className="image-inner"
              style={{scale: imageScale}}
            >
              <div 
                className="placeholder-image"
                style={{ 
                  backgroundImage: `url(${src})`,
                  backgroundColor: '#ddd'
                }}
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Main Cards component
const Cards = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="cards-component">
      
      <main ref={container} className="cards-container">
        {projects.map((project, i) => {
          const targetScale = 1 - ((projects.length - i) * 0.05);
          return (
            <Card 
              key={project.id} 
              i={i} 
              {...project} 
              progress={scrollYProgress} 
              range={[i * 0.25, 1]} 
              targetScale={targetScale}
            />
          );
        })}
      </main>
    </div>
  );
};

export default Cards;