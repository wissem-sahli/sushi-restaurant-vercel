import React from 'react';
import { motion } from 'framer-motion';
import './Review.css';

const Reviews = () => {
  // Testimonial data
  const testimonialsRow1 = [
    {
      id: 'maram',
      name: 'Maram Dridi',
      image: '/src/assets/wissem_prof.jpeg',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: 'mecfmf'
    },
    {
      id: 'rim',
      name: 'Rim Zribi',
      image: 'https://framerusercontent.com/images/fQcC7jD8yUQNS079oPk3Tg0tLJg.jpeg',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: '16k3d0z'
    },
    {
      id: 'fatma',
      name: 'Fatma Ruisi',
      image: 'https://framerusercontent.com/images/UivpR8cAXEPuclVdQQyWaN7PFA.jpg?scale-down-to=512',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: 'alslyo'
    },
    {
      id: 'karim',
      name: 'Karim Lajili',
      image: 'https://framerusercontent.com/images/hMH48cvQuk4lqZ2SeJy9NYUjc.jpg?scale-down-to=512',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: 'pi9i26'
    },
    {
      id: 'sarah',
      name: 'Sarah Ben Jannat',
      image: 'https://framerusercontent.com/images/peLAhsrHVtL7FshB8uf2LnxrYuk.jpg?scale-down-to=512',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: '16czjhr'
    }
  ];

  const testimonialsRow2 = [
    {
      id: 'nour',
      name: 'Nour Suisi',
      image: 'https://framerusercontent.com/images/zO8CXAbZbjred9oHxhnb96KUt4U.jpeg',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: 'xv81wk'
    },
    {
      id: 'walid',
      name: 'Walid Marweni',
      image: 'https://framerusercontent.com/images/QnCdsLuIn7xDioEpcSWnAFazUYE.jpg?scale-down-to=512',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: '1nxw406'
    },
    {
      id: 'ons',
      name: 'Ons Bjaoui',
      image: 'https://framerusercontent.com/images/wzJYnM5aPOvclapdsjCXpneQI.png',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: '1j590ty'
    },
    {
      id: 'imen',
      name: 'Imen Zarkaoui',
      image: 'https://framerusercontent.com/images/uvssltm0tovIbGGgC213aEHbTA.jpg?scale-down-to=512',
      text: 'Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: '1w5yjvu'
    },
    {
      id: 'yassine',
      name: 'Yassine Trabelsi',
      image: 'https://framerusercontent.com/images/Umtyl95xdqVtLDdTJYBmdfdTck.jpg?scale-down-to=512',
      text: ' Merci barsha ❤️',
      width: 300,
      height: 200,
      variant: 'em3a7o'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const slideVariants = {
    animate: {
      x: [0, -1000],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        },
      },
    },
  };

  const slideVariants2 = {
    animate: {
      x: [-1000, 0],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 25,
          ease: "linear",
        },
      },
    },
  };

  const TestimonialCard = ({ testimonial, index }) => (
    <motion.div
      className="testimonial-card"
      variants={itemVariants}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="testimonial-content">
        <div className="testimonial-header">
          <div className="testimonial-avatar">
            <img 
              src={testimonial.image} 
              alt={testimonial.name}
              className="testimonial-image"
            />
          </div>
          <div className="testimonial-info">
            <h3 className="testimonial-name">
              {testimonial.name}
            </h3>
            <div className="testimonial-rating">
              <img 
                width="80" 
                height="15" 
                src="https://framerusercontent.com/images/InL2lTTFiMLfaRpROnHZUbLtMKE.svg" 
                alt="5 stars rating" 
                className="rating-stars"
              />
            </div>
          </div>
        </div>
        <div className="testimonial-body">
          <p className="testimonial-text">
            {testimonial.text}
          </p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <motion.div 
      className="reviews-section" 
      id="testimonials"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <div className="reviews-container">
        <div className="reviews-header">
          {/* Title */}
          <motion.div 
            className="section-title-wrapper" 
            style={{ transform: 'none' }}
            variants={itemVariants}
          >
            <h2 className="section-title" style={{ '--framer-font-family': '"Inter Display", "Inter Display Placeholder", sans-serif', '--framer-font-size': '55px', '--framer-font-weight': '500', '--framer-letter-spacing': '-0.04em', '--framer-line-height': '1.1em', '--framer-text-alignment': 'center', '--framer-text-color': 'rgb(255, 255, 255)' }}>
              Bientôt ton avis <span className="section-title-accent" style={{ '--framer-font-family': '"Instrument Serif", "Instrument Serif Placeholder", serif', '--framer-font-style': 'italic', '--framer-font-weight': '400' }}>ici </span>?
            </h2>
          </motion.div>

          {/* Subtitle */}
          <motion.div 
            className="section-subtitle-wrapper" 
            style={{ transform: 'translateX(-50%)' }}
            variants={itemVariants}
          >
            <p className="section-subtitle" style={{ '--framer-font-family': '"Satoshi", "Satoshi Placeholder", sans-serif', '--framer-font-size': '18px', '--framer-font-weight': '500', '--framer-letter-spacing': '-0.02em', '--framer-line-height': '1.5em', '--framer-text-alignment': 'center', '--framer-text-color': 'rgba(255, 255, 255, 0.7)' }}>
              Découvrez les retours 100% authentiques de nos apprenants 
            </p>
          </motion.div>
        </div>

        {/* Background Grid */}
        <div className="grid-background">
          <div className="grid-container">
            <div className="grid-background-image-wrapper" style={{ position: 'absolute', borderRadius: 'inherit', inset: '0px' }}>
              <img 
                decoding="auto" 
                loading="lazy" 
                width="3840" 
                height="2160" 
                sizes="1200px" 
                srcSet="https://framerusercontent.com/images/wwbsS5B2jq7ReaUidHboPOGp8.jpg?scale-down-to=512&width=3840&height=2160 512w,https://framerusercontent.com/images/wwbsS5B2jq7ReaUidHboPOGp8.jpg?scale-down-to=1024&width=3840&height=2160 1024w,https://framerusercontent.com/images/wwbsS5B2jq7ReaUidHboPOGp8.jpg?scale-down-to=2048&width=3840&height=2160 2048w,https://framerusercontent.com/images/wwbsS5B2jq7ReaUidHboPOGp8.jpg?width=3840&height=2160 3840w" 
                src="https://framerusercontent.com/images/wwbsS5B2jq7ReaUidHboPOGp8.jpg?scale-down-to=2048&width=3840&height=2160" 
                alt="" 
                className="grid-background-image"
                style={{ display: 'block', width: '100%', height: '100%', borderRadius: 'inherit', objectPosition: 'center center', objectFit: 'cover' }} 
              />              
            </div>
          </div>
        </div>

      <motion.div 
        className="testimonials-wrapper"
        id="testimonials-content" 
        style={{ backgroundColor: 'rgb(12, 12, 12)'}}
        variants={containerVariants}
      >
        <div className="testimonials-grid">
          
          {/* Row 1 - Horizontal Scroll */}
          <div className="testimonial-row scroll-forward">
            <section className="scroll-section">
              <motion.ul 
                className="testimonials-list"
                style={{ display: 'flex', width: '100%', height: '100%', maxWidth: '100%', maxHeight: '100%', placeItems: 'center', margin: '0px', padding: '0px', listStyleType: 'none', gap: '16px', position: 'relative', flexDirection: 'row', willChange: 'transform' }}
                variants={slideVariants}
                animate="animate"
              >
                {[...testimonialsRow1, ...testimonialsRow1].map((testimonial, index) => (
                  <li key={`row1-${index}`} className="testimonial-item" style={{ width: testimonial.width, height: testimonial.height }}>
                    <div className="testimonial-wrapper" style={{ width: testimonial.width, height: testimonial.height, flexShrink: 0 }}>
                      <TestimonialCard testimonial={testimonial} index={index} />
                    </div>
                  </li>
                ))}
              </motion.ul>
            </section>
          </div>

          {/* Row 2 - Horizontal Scroll (reverse direction) */}
          <div className="testimonial-row scroll-reverse">
            <section className="scroll-section" style={{ display: 'flex', width: '100%', height: '100%', maxWidth: '100%', maxHeight: '100%', placeItems: 'center', margin: '0px', padding: '0px', listStyleType: 'none', opacity: 1, maskImage: 'linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 12.5%, rgb(0, 0, 0) 87.5%, rgba(0, 0, 0, 0) 100%)', overflow: 'hidden' }}>
              <motion.ul 
                className="testimonials-list"
                style={{ display: 'flex', width: '100%', height: '100%', maxWidth: '100%', maxHeight: '100%', placeItems: 'center', margin: '0px', padding: '0px', listStyleType: 'none', gap: '16px', position: 'relative', flexDirection: 'row', willChange: 'transform' }}
                variants={slideVariants2}
                animate="animate"
              >
                {[...testimonialsRow2, ...testimonialsRow2].map((testimonial, index) => (
                  <li key={`row2-${index}`} className="testimonial-item" style={{ height: 202 }}>
                    <div className="testimonial-wrapper" style={{ height: 202, flexShrink: 0 }}>
                      <TestimonialCard testimonial={testimonial} index={index} />
                    </div>
                  </li>
                ))}
              </motion.ul>
            </section>
          </div>
        </div>
      </motion.div>
      </div>
    </motion.div>
  );
};

export default Reviews;