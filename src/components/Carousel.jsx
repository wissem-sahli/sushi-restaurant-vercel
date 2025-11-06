import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ============================================
// EASY CONFIGURATION - EDIT YOUR IMAGES HERE
// ============================================
const CAROUSEL_CONFIG = {
  title: "About me",
  titleColor: "rgba(32, 18, 7, 1)", // Orange color
  infoTextColor: "rgba(32, 18, 7, 1)", // Orange color for text
  
  // ADD YOUR IMAGES HERE - Just change the URLs!
  images: [
    {
      id: "1",
      url: "https://res.cloudinary.com/duupou64h/image/upload/v1762446162/wess1_j9jbsi.webp",
      caption: "Hello!",
      description: "ME"
    },
    {
      id: "2",
      url: "https://res.cloudinary.com/duupou64h/image/upload/v1762446164/wess2_twblmw.webp",
      caption: "!مرحبًا",
      description: "Me"
    },
    {
      id: "3",
      url: "https://res.cloudinary.com/duupou64h/image/upload/v1762446163/wess3_yj9lvs.webp",
      caption: "Salut!",
      description: "Me"
    },
    {
      id: "4",
      url: "https://res.cloudinary.com/duupou64h/image/upload/v1762446157/wess4_gytxc4.webp",
      caption: "Hola!",
      description: "Me"
    },
    {
      id: "5",
      url: "https://res.cloudinary.com/duupou64h/image/upload/v1762446342/wess5_afmqvq.webp",
      caption: "你好!(Nǐ hǎo)",
      description: "Fifth amazing photo"
    },
    {
      id: "6",
      url: "https://res.cloudinary.com/duupou64h/image/upload/v1762446158/wess6_yykb2o.webp",
      caption: "Merhaba!",
      description: "ME"
    },
    {
    id: "7",
    url: "https://res.cloudinary.com/duupou64h/image/upload/v1762447003/wissem_dshtsc.webp",
    caption: "Hallo!",
    description: "ME"
    }
  ]
};

// Carousel Component
export const PhotoCarousel = ({
  images = CAROUSEL_CONFIG.images,
  title = CAROUSEL_CONFIG.title,
  titleSize = "2xl",
  titleColor = CAROUSEL_CONFIG.titleColor,
  background,
  cardWidth = 280,
  cardHeight = 380,
  cardRadius = 20,
  showArrows = true,
  showDots = true,
  keyboardNavigation = true,
  touchNavigation = true,
  animationDuration = 800,
  autoPlay = 0,
  pauseOnHover = true,
  visibleCards = 2,
  sideCardScale = 0.9,
  sideCardOpacity = 0.8,
  grayscaleEffect = true,
  infoPosition = "bottom",
  infoTextColor = CAROUSEL_CONFIG.infoTextColor,
  infoBackground = "transparent",
  onImageChange,
  onCardClick,
  initialIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const totalImages = images.length;

  const paginate = useCallback(
    (newDirection) => {
      if (totalImages === 0) return;
      setDirection(newDirection);
      const nextIndex = (currentIndex + newDirection + totalImages) % totalImages;
      setCurrentIndex(nextIndex);
      onImageChange?.(images[nextIndex], nextIndex);
    },
    [currentIndex, totalImages, images, onImageChange]
  );

  const wrapIndex = (index) => {
    return (index + totalImages) % totalImages;
  };

  const calculatePosition = (index) => {
    const activeIndex = currentIndex;
    const diff = wrapIndex(index - activeIndex);

    if (diff === 0) return 'center';
    if (diff <= visibleCards) return `right-${diff}`;
    if (diff >= totalImages - visibleCards) return `left-${totalImages - diff}`;
    return 'hidden';
  };

  const getVariantStyles = (position) => {
    const transition = {
      duration: animationDuration / 1000,
      ease: [0.25, 0.46, 0.45, 0.94],
    };

    switch (position) {
      case 'center':
        return {
          zIndex: 10,
          opacity: 1,
          scale: 1.1,
          x: 0,
          filter: 'grayscale(0%)',
          pointerEvents: 'auto',
          transition,
        };
      case 'right-1':
        return {
          zIndex: 5,
          opacity: sideCardOpacity,
          scale: sideCardScale,
          x: cardWidth * 0.7,
          filter: grayscaleEffect ? 'grayscale(100%)' : 'grayscale(0%)',
          pointerEvents: 'auto',
          transition,
        };
      case 'right-2':
        return {
          zIndex: 1,
          opacity: sideCardOpacity * 0.7,
          scale: sideCardScale * 0.9,
          x: cardWidth * 1.4,
          filter: grayscaleEffect ? 'grayscale(100%)' : 'grayscale(0%)',
          pointerEvents: 'auto',
          transition,
        };
      case 'left-1':
        return {
          zIndex: 5,
          opacity: sideCardOpacity,
          scale: sideCardScale,
          x: -cardWidth * 0.7,
          filter: grayscaleEffect ? 'grayscale(100%)' : 'grayscale(0%)',
          pointerEvents: 'auto',
          transition,
        };
      case 'left-2':
        return {
          zIndex: 1,
          opacity: sideCardOpacity * 0.7,
          scale: sideCardScale * 0.9,
          x: -cardWidth * 1.4,
          filter: grayscaleEffect ? 'grayscale(100%)' : 'grayscale(0%)',
          pointerEvents: 'auto',
          transition,
        };
      default:
        return {
          zIndex: 0,
          opacity: 0,
          scale: 0.8,
          x: direction > 0 ? cardWidth * (visibleCards + 1) : -cardWidth * (visibleCards + 1),
          pointerEvents: 'none',
          filter: grayscaleEffect ? 'grayscale(100%)' : 'grayscale(0%)',
          transition,
        };
    }
  };

  useEffect(() => {
    let interval;
    if (autoPlay > 0) {
      interval = setInterval(() => {
        paginate(1);
      }, autoPlay);
    }

    const carouselContainer = document.getElementById('photo-carousel-container');

    const handleMouseEnter = () => {
      if (pauseOnHover && autoPlay > 0) clearInterval(interval);
    };

    const handleMouseLeave = () => {
      if (pauseOnHover && autoPlay > 0) {
        interval = setInterval(() => {
          paginate(1);
        }, autoPlay);
      }
    };

    if (carouselContainer && pauseOnHover && autoPlay > 0) {
      carouselContainer.addEventListener('mouseenter', handleMouseEnter);
      carouselContainer.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      clearInterval(interval);
      if (carouselContainer && pauseOnHover && autoPlay > 0) {
        carouselContainer.removeEventListener('mouseenter', handleMouseEnter);
        carouselContainer.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [autoPlay, paginate, pauseOnHover]);

  useEffect(() => {
    if (!keyboardNavigation) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        paginate(-1);
      } else if (e.key === 'ArrowRight') {
        paginate(1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [keyboardNavigation, paginate]);

  const handleTouchStart = (e) => {
    if (!touchNavigation) return;
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!touchNavigation) return;
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchNavigation) return;

    const swipeThreshold = 50;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        paginate(1);
      } else {
        paginate(-1);
      }
    }
  };

  const titleSizeMap = {
    sm: '2.5rem',
    md: '3rem',
    lg: '3.75rem',
    xl: '4.5rem',
    '2xl': '6rem',
  };

  return (
    <>
      <style>{`
        .carousel-container {
          min-height: 150vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
          background: transparent;
          position: relative;
          top: -80px;
        }

        .carousel-title {
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -0.025em;
          position: absolute;
          top: 1.5rem;
          left: 50%;
          transform: translate(-50%, 80%);
          pointer-events: none;
          white-space: nowrap;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          background: linear-gradient(rgba(32, 18, 7, 1) 40%, transparent 76%) text;
        }

        .carousel-main {
          width: 100%;
          max-width: 72rem;
          position: relative;
          perspective: 1000px;
        }

        .nav-button {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0, 0, 0, 0.6);
          color: white;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 20;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
        }

        .nav-button:hover {
          background: rgba(0, 0, 0, 0.8);
          transform: translateY(-50%) scale(1.1);
        }

        .nav-button:active {
          transform: translateY(-50%) scale(0.9);
        }

        .nav-button-left {
          left: 1.25rem;
        }

        .nav-button-right {
          right: 1.25rem;
        }

        .cards-track {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          transform-style: preserve-3d;
        }

        .card_me {
          position: absolute;
          background: white;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          cursor: pointer;
          top: 50%;
          left: 50%;
        }

        .card_me img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .card-overlay-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 1rem;
          text-align: center;
        }

        .card-overlay-info h3 {
          font-size: 1.125rem;
          font-weight: bold;
          margin: 0;
        }

        .card-overlay-info p {
          font-size: 0.875rem;
          opacity: 0.9;
          margin: 0.25rem 0 0 0;
        }

        .info-bottom {
          text-align: center;
        }

        .info-bottom h2 {
          font-size: 2.25rem;
          font-weight: bold;
          margin-bottom: 0.75rem;
          position: relative;
          display: inline-block;
        }

        .info-bottom-underline {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          height: 2px;
          margin-top: 0.5rem;
        }

        .info-bottom p {
          font-size: 1.25rem;
          font-weight: 500;
          opacity: 0.8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin: 0;
        }

        .info-bottom .bio {
          font-size: 1rem;
          margin-top: 1rem;
          max-width: 32rem;
          margin-left: auto;
          margin-right: auto;
          opacity: 0.7;
          text-transform: none;
          letter-spacing: normal;
        }

        .dots-container {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .dot {
          width: 0.75rem;
          height: 0.75rem;
          border-radius: 50%;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
          padding: 0;
        }

        .dot:hover {
          transform: scale(1.1);
        }

        .dot:active {
          transform: scale(0.9);
        }

        .dot-active {
          transform: scale(1.25);
        }

        .chevron-icon {
          width: 1.5rem;
          height: 1.5rem;
        }
      `}</style>

      <div
        id="photo-carousel-container"
        className="carousel-container"
        style={{ background: background }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {title && (
          <h2
            className="carousel-title"
            style={{
              fontSize: titleSizeMap[titleSize],
              background: `linear-gradient(to bottom, ${titleColor}75 40%, transparent 76%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >
            {title}
          </h2>
        )}

        <div
          className="carousel-main"
          style={{
            height: cardHeight + 100,
          }}
        >
          {showArrows && (
            <>
              <button
                onClick={() => paginate(-1)}
                className="nav-button nav-button-left"
              >
                <svg className="chevron-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => paginate(1)}
                className="nav-button nav-button-right"
              >
                <svg className="chevron-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <div className="cards-track">
            <AnimatePresence initial={false} custom={direction}>
              {images.map((image, index) => {
                const position = calculatePosition(index);
                const isCurrent = index === currentIndex;

                if (position === 'hidden' && !isCurrent) return null;

                return (
                  <motion.div
                    key={image.id}
                    className="card_me"
                    style={{
                      width: cardWidth,
                      height: cardHeight,
                      borderRadius: cardRadius,
                      marginLeft: -cardWidth / 2,
                      marginTop: -cardHeight / 2,
                    }}
                    initial={getVariantStyles('hidden')}
                    animate={getVariantStyles(position)}
                    exit={getVariantStyles('hidden')}
                    onClick={() => {
                      if (!isCurrent) {
                        const newDirection = index > currentIndex ? 1 : -1;
                        setDirection(newDirection);
                        setCurrentIndex(index);
                        onImageChange?.(images[index], index);
                      }
                      onCardClick?.(image, index);
                    }}
                  >
                    <img
                      src={image.url}
                      alt={image.caption}
                      loading='lazy'
                    />

                    {infoPosition === 'overlay' && (
                      <div
                        className="card-overlay-info"
                        style={{
                          background: infoBackground || "linear-gradient(transparent, rgba(0,0,0,0.8))",
                          color: infoTextColor,
                        }}
                      >
                        <h3>{image.caption}</h3>
                        <p>{image.description}</p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {infoPosition === 'bottom' && images[currentIndex] && (
          <motion.div
            key={images[currentIndex].id + "-info"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="info-bottom"
          >
            <h2 style={{ color: infoTextColor }}>
              {images[currentIndex].caption}
              <span
                className="info-bottom-underline"
                style={{ background: infoTextColor }}
              />
            </h2>
            <p style={{ color: infoTextColor }}>
              {images[currentIndex].description}
            </p>
          </motion.div>
        )}

        {showDots && (
          <div className="dots-container">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (index !== currentIndex) {
                    const newDirection = index > currentIndex ? 1 : -1;
                    setDirection(newDirection);
                    setCurrentIndex(index);
                    onImageChange?.(images[index], index);
                  }
                }}
                className={`dot ${index === currentIndex ? 'dot-active' : ''}`}
                style={{
                  background: index === currentIndex
                    ? infoTextColor
                    : `${infoTextColor}40`,
                }}
              />
            ))}
          </div>
        )}

        <span
             style={{
                   position: 'relative',
                   top: '40px',
                   left: 0,
                   width: '60%',
                   height: '1px',
                   marginTop: '0.5rem',
                   background: 'rgb(32, 18, 7)',
             }}>
        </span>

      </div>
    </>
  );
};

// Demo usage
export default function App() {
  return <PhotoCarousel />;
}