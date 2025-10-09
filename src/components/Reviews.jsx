// Review.jsx
import React, { useState, useEffect, useRef } from 'react';
import './Review.css';

const Review = () => {
  // Sample reviews data
  const reviews = [
    {
      id: 1,
      name: "Wissem Sahli",
      rating: 4,
      text: "very goood taste",
      avatar: "/src/assets/wissem_prof.jpeg"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      rating: 5,
      text: "Excellent quality and service!",
      avatar: "/src/assets/sarah_avatar.jpeg"
    },
    {
      id: 3,
      name: "Michael Chen",
      rating: 3,
      text: "Good but could be better",
      avatar: "/src/assets/michael_avatar.jpeg"
    },
    {
      id: 4,
      name: "Emma Wilson",
      rating: 5,
      text: "Absolutely delicious! Will come again.",
      avatar: "/src/assets/emma_avatar.jpeg"
    },
    {
      id: 5,
      name: "David Brown",
      rating: 4,
      text: "Great value for money",
      avatar: "/src/assets/david_avatar.jpeg"
    },
    {
      id: 6,
      name: "Lisa Garcia",
      rating: 5,
      text: "Best sushi I've ever had!",
      avatar: "/src/assets/lisa_avatar.jpeg"
    }
  ];

  // State for review form
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Refs for scrolling animation
  const scrollContainerRef = useRef(null);
  const animationRef = useRef(null);
  const scrollPositionRef = useRef(0);

  // Scrolling animation effect
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const scrollSpeed = 1; // Adjust speed as needed
    
    const animate = () => {
      scrollPositionRef.current -= scrollSpeed;
      
      // Reset position when scrolled completely
      if (Math.abs(scrollPositionRef.current) >= scrollContainer.scrollWidth / 2) {
        scrollPositionRef.current = 0;
      }
      
      scrollContainer.style.transform = `translateX(${scrollPositionRef.current}px)`;
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Handle star rating selection
  const handleStarClick = (value) => {
    setRating(value);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setRating(0);
        setComment('');
      }, 3000);
    }, 1500);
  };

  // Render star rating
  const renderStars = (ratingValue) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i 
        key={i}
        className={`star fa fa-star ${i < ratingValue ? 'selected' : ''}`}
        title={`${i + 1} star${i !== 0 ? 's' : ''}`}
        onClick={() => handleStarClick(i + 1)}
      ></i>
    ));
  };

  // Render review stars (display only)
  const renderReviewStars = (ratingValue) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className={i < ratingValue ? 'filled' : 'empty'}>
          {i < ratingValue ? '★' : '☆'}
        </span>
      );
    }
    return <div className="review-stars">{stars}</div>;
  };

  return (
    <div className="review-component">
      {/* Scrolling Reviews Section */}
      <section className="scrolling-reviews" aria-label="Customer reviews">
        <h2>What Our Customers Say</h2>
        <div className="reviews-container">
          <div className="reviews-track" ref={scrollContainerRef}>
            {/* Duplicate reviews for seamless scrolling */}
            {[...reviews, ...reviews].map((review, index) => (
              <article key={`${review.id}-${index}`} className="review-card">
                <header className="review-header">
                  <div className="review-avatar-placeholder">
                    {review.name.charAt(0)}
                  </div>
                  <div className="review-meta">
                    <h4 className="review-name">{review.name}</h4>
                    {renderReviewStars(review.rating)}
                  </div>
                </header>
                <p className="review-text">"{review.text}"</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Review Submission Form */}
      <section className="review-form-section">
        <h2>How was your experience with our product?</h2>
        
        {!isSubmitted ? (
          <form className="review-form" onSubmit={handleSubmit}>
            <div className="rating-component">
              <div className="stars-box">
                {renderStars(rating)}
              </div>
              <div className="rating-display">
                {rating > 0 && (
                  <span>
                    {rating} star{rating !== 1 ? 's' : ''} selected
                  </span>
                )}
              </div>
            </div>

            <div className="feedback-section">
              <textarea
                className="comment-input"
                placeholder="Please share your experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
              ></textarea>
            </div>

            <div className="submit-section">
              <button 
                type="submit" 
                className="submit-button"
                disabled={rating === 0 || isLoading}
              >
                {isLoading ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </form>
        ) : (
          <div className="submission-success">
            <div className="success-icon">✓</div>
            <p>Thank you for your review!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Review;