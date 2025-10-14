"use client";

import React, { useRef, useEffect, useState, useMemo, useContext } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

// Utility function
const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

// Context for shared velocity
const ThreeDScrollTriggerContext = React.createContext(null);

// Container component
function ThreeDScrollTriggerContainer({ children, className = "", ...props }) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  
  const velocityFactor = useTransform(smoothVelocity, (v) => {
    const sign = v < 0 ? -1 : 1;
    const magnitude = Math.min(5, (Math.abs(v) / 1000) * 5);
    return sign * magnitude;
  });

  return (
    <ThreeDScrollTriggerContext.Provider value={velocityFactor}>
      <div className={`testimonial-container ${className}`} {...props}>
        {children}
      </div>
    </ThreeDScrollTriggerContext.Provider>
  );
}

// Row implementation
function ThreeDScrollTriggerRowImpl({ 
  children, 
  baseVelocity = 5, 
  direction = 1, 
  className = "", 
  velocityFactor,
  ...props 
}) {
  const containerRef = useRef(null);
  const [numCopies, setNumCopies] = useState(3);
  const x = useMotionValue(0);

  const prevTimeRef = useRef(null);
  const unitWidthRef = useRef(0);
  const baseXRef = useRef(0);

  const childrenArray = useMemo(() => React.Children.toArray(children), [children]);

  const BlockContent = useMemo(() => {
    return <div className="testimonial-group">{childrenArray}</div>;
  }, [childrenArray]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const block = container.querySelector(".testimonial-scroll-block");
    if (block) {
      const measuredWidth = block.scrollWidth;
      if (measuredWidth > 0) {
        unitWidthRef.current = measuredWidth;
        const containerWidth = container.offsetWidth;
        const needed = Math.max(2, Math.ceil(containerWidth / measuredWidth) + 1);
        if (needed > 0 && isFinite(needed)) {
          setNumCopies(needed);
        } else {
          setNumCopies(3);
        }
      }
    }
  }, [childrenArray]);

  useAnimationFrame((time) => {
    if (prevTimeRef.current == null) prevTimeRef.current = time;
    const dt = Math.max(0, Math.min(1, (time - prevTimeRef.current) / 1000));
    prevTimeRef.current = time;

    const unitWidth = unitWidthRef.current;
    if (unitWidth <= 0 || !isFinite(unitWidth)) return;

    try {
      const velocity = velocityFactor.get();
      const speedMultiplier = Math.min(5, Math.abs(velocity));
      const scrollDirection = velocity >= 0 ? 1 : -1;
      const currentDirection = direction * scrollDirection;

      const pixelsPerSecond = (unitWidth * baseVelocity) / 100;
      const moveBy = currentDirection * pixelsPerSecond * (1 + speedMultiplier) * dt;

      let newX = baseXRef.current + moveBy;
      
      if (newX > unitWidth) {
        newX = newX - unitWidth;
      } else if (newX < -unitWidth) {
        newX = newX + unitWidth;
      }
      
      if (isFinite(newX)) {
        baseXRef.current = newX;
        x.set(newX);
      }
    } catch (error) {
      console.warn('Animation frame error:', error);
    }
  });

  const xTransform = useTransform(x, (v) => {
    const safeValue = isFinite(v) ? v : 0;
    return `translate3d(${-safeValue}px,0,0)`;
  });

  const safeNumCopies = Math.max(1, numCopies || 3);

  return (
    <div ref={containerRef} className={`testimonial-scroll ${className}`} {...props}>
      <motion.div className="testimonial-track" style={{ transform: xTransform }}>
        {Array.from({ length: safeNumCopies }).map((_, i) => (
          <div key={i} className={i === 0 ? "testimonial-scroll-block" : "testimonial-block-copy"}>
            {BlockContent}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// Main Row component
function ThreeDScrollTriggerRow(props) {
  const sharedVelocityFactor = useContext(ThreeDScrollTriggerContext);
  if (sharedVelocityFactor) {
    return <ThreeDScrollTriggerRowImpl {...props} velocityFactor={sharedVelocityFactor} />;
  }
  
  const { scrollY } = useScroll();
  const localVelocity = useVelocity(scrollY);
  const localSmoothVelocity = useSpring(localVelocity, { damping: 50, stiffness: 400 });
  const localVelocityFactor = useTransform(localSmoothVelocity, (v) => {
    const sign = v < 0 ? -1 : 1;
    const magnitude = Math.min(5, (Math.abs(v) / 1000) * 5);
    return sign * magnitude;
  });

  return <ThreeDScrollTriggerRowImpl {...props} velocityFactor={localVelocityFactor} />;
}

// Star rating component
const StarRating = ({ rating }) => {
  return (
    <div className="star-rating">
      {'★'.repeat(rating) + '☆'.repeat(5 - rating)}
    </div>
  );
};

// Testimonial card component
const TestimonialCard = ({ review }) => {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <img src={review.avatar} alt={review.name} className="testimonial-avatar" />
        <div>
          <h4 className="testimonial-name">{review.name}</h4>
          <p className="testimonial-company">{review.company}</p>
        </div>
      </div>
      <p className="testimonial-text">{review.text}</p>
      <StarRating rating={review.rating} />
    </div>
  );
};

// Main Reviews component
export function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Aria Thompson",
      company: "CreativePixel Studio",
      text: "Lightswind UI has completely changed how we design modern interfaces. Every component feels elegant, responsive, and intuitive.",
      avatar: "https://i.pravatar.cc/150?img=25",
      rating: 5
    },
    {
      id: 2,
      name: "Ethan Rivera",
      company: "CodeLoom Technologies",
      text: "The customization options in Lightswind UI are unmatched. We built an entire SaaS dashboard in days instead of weeks.",
      avatar: "https://i.pravatar.cc/150?img=45",
      rating: 5
    },
    {
      id: 3,
      name: "Maya Chen",
      company: "Visionary Labs",
      text: "I've used many design systems, but Lightswind UI strikes the perfect balance between flexibility and aesthetics. It's a developer's dream!",
      avatar: "https://i.pravatar.cc/150?img=36",
      rating: 5
    },
    {
      id: 4,
      name: "Liam Patel",
      company: "NextGen Interfaces",
      text: "From landing pages to complex dashboards, Lightswind UI makes building visually consistent UIs effortless and fun.",
      avatar: "https://i.pravatar.cc/150?img=51",
      rating: 4
    },
    {
      id: 5,
      name: "Zoe Williams",
      company: "Studio Aurora",
      text: "The attention to detail is phenomenal. The animations, spacing, and component harmony make every project feel premium.",
      avatar: "https://i.pravatar.cc/150?img=11",
      rating: 5
    }
  ];

  return (
    <>
      <style jsx>{`
        .testimonial-container {
          position: relative;
          width: 100%;
        }

        .testimonial-scroll {
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
          padding: 8px 0;
        }

        .testimonial-track {
          display: inline-flex;
          will-change: transform;
          transform: translateZ(0);
        }

        .testimonial-group {
          display: inline-flex;
          flex-shrink: 0;
        }

        .testimonial-scroll-block, .testimonial-block-copy {
          display: inline-flex;
        }

        .testimonial-card {
          display: inline-flex;
          flex-direction: column;
          align-items: flex-start;
          width: 288px;
          background-color: #f3f4f6;
          padding: 16px;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          margin: 0 16px;
        }

        .testimonial-header {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .testimonial-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
        }

        .testimonial-name {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
          margin: 0;
        }

        .testimonial-company {
          font-size: 12px;
          color: #6b7280;
          margin: 0;
        }

        .testimonial-text {
          font-size: 14px;
          margin-top: 12px;
          white-space: normal;
        }

        .star-rating {
          margin-top: 8px;
          font-size: 16px;
          color: #000;
        }
      `}</style>

      <ThreeDScrollTriggerContainer>
        {/* First row - right direction */}
        <ThreeDScrollTriggerRow baseVelocity={5} direction={1}>
          {reviews.map((review) => (
            <TestimonialCard key={review.id} review={review} />
          ))}
        </ThreeDScrollTriggerRow>

        {/* Second row - left direction */}
        <ThreeDScrollTriggerRow baseVelocity={5} direction={-1}>
          {reviews.map((review) => (
            <TestimonialCard key={review.id} review={review} />
          ))}
        </ThreeDScrollTriggerRow>

        {/* Third row - right direction */}
        <ThreeDScrollTriggerRow baseVelocity={5} direction={1}>
          {reviews.map((review) => (
            <TestimonialCard key={review.id} review={review} />
          ))}
        </ThreeDScrollTriggerRow>
      </ThreeDScrollTriggerContainer>
    </>
  );
}