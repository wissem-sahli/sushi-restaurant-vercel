import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const SushiLoader = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const timelineRef = useRef(null);

  useEffect(() => {
    initSushiLoader();
  }, []);

  const initSushiLoader = () => {
    const tl = gsap.timeline();
    timelineRef.current = tl;

    // Set initial state
    tl.set(".loading-screen", { top: "0" });
    
    if (window.innerWidth > 540) {
      tl.set("main .fade-in-content", { y: "50vh", opacity: 0 });
    } else {
      tl.set("main .fade-in-content", { y: "10vh", opacity: 0 });
    }

    tl.set(".loading-words", { opacity: 0, y: -50 });
    tl.set(".sushi-roll", { rotation: 0, scale: 0 });
    tl.set(".chopsticks", { x: -100, opacity: 0 });
    
    if (window.innerWidth > 540) {
      tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "10vh" });
    } else {
      tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "5vh" });
    }

    // Animate sushi roll in
    tl.to(".sushi-roll", {
      duration: 0.6,
      scale: 1,
      rotation: 360,
      ease: "back.out(1.7)",
      delay: 0.3
    });

    // Animate chopsticks
    tl.to(".chopsticks", {
      duration: 0.5,
      x: 0,
      opacity: 1,
      ease: "power2.out"
    }, "-=0.3");

    // Fade in loading words
    tl.to(".loading-words", {
      duration: 0.3,
      opacity: 1,
      y: -50,
      ease: "power4.out"
    }, "-=0.2");

    // Cycle through sushi-related words
    tl.to(".loading-words .sushi-word", {
      duration: 0.7,
      opacity: 1,
      stagger: {
        each: 1,
        onComplete: function() {
          gsap.to(this.targets()[0], {
            duration: 0.2,
            opacity: 0,
            delay: 0.2
          });
        }
      },
      ease: "power2.inOut"
    });


    // Spin sushi roll out
    tl.to(".sushi-roll", {
      duration: 0.5,
      rotation: 720,
      scale: 0,
      ease: "back.in(1.7)"
    }, "+=0.3");

    // Move chopsticks out
    tl.to(".chopsticks", {
      duration: 0.4,
      x: 100,
      opacity: 0,
      ease: "power2.in"
    }, "-=0.5");

    // Slide loading screen up
    tl.to(".loading-screen", {
      duration: 0.8,
      top: "-100%",
      ease: "power4.inOut"
    });

    // Animate bottom curtain
    tl.to(".loading-screen .rounded-div-wrap.bottom", {
      duration: 1,
      height: "0vh",
      ease: "power4.inOut"
    }, "-=0.8");

    // Fade out words
    tl.to(".loading-words", {
      duration: 0.2,
      opacity: 0,
      ease: "linear"
    }, "-=0.8");

    // Reset positions
    tl.set(".loading-screen", { top: "calc(-100%)" });
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "0vh" });

    // Animate content in
    tl.to("main .fade-in-content", {
      duration: 1.5,
      y: "0vh",
      opacity: 1,
      stagger: 0.1,
      ease: "expo.out",
      clearProps: "all",
      onComplete: () => setIsLoaded(true)
    }, "-=0.8");
  };

  return (
    <>
      <div className="loading-container">
        <div className="loading-screen">
          <div className="rounded-div-wrap top">
            <div className="rounded-div"></div>
          </div>
          
          <div className="sushi-animation">
            <div className="sushi-roll">
                <img src="https://res.cloudinary.com/duupou64h/image/upload/v1762446141/logo_yxbwfk.webp" loading="lazy" width={"80px"} height={"80px"} alt="" />
            </div>
            
            <div className="chopsticks">
              <div className="chopstick chopstick-1"></div>
              <div className="chopstick chopstick-2"></div>
            </div>
          </div>

          <div className="loading-words">
            <h2 className="sushi-word sushi-word-first">Welcome To MySushi<div className="dot"></div></h2>
          </div>

          <div className="rounded-div-wrap bottom">
            <div className="rounded-div"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* ==================== Sushi Loader ==================== */
        .loading-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          z-index: 9999;
          pointer-events: none;
          background: transparent;
        }

        .loading-screen {
          position: relative;
          padding: 0;
          width: 100%;
          height: 100%;
          left: 0;
          will-change: top;
          background: linear-gradient(135deg, #1a0000 0%, #2d1b1b 100%);
        }

        /* Rounded curtain divs */
        .rounded-div-wrap {
          width: 100%;
          position: absolute;
          overflow: hidden;
        }

        .rounded-div-wrap.top {
          top: 0;
          transform: translateY(-99%) scale(1, -1);
          z-index: 2;
          height: 0vh;
          will-change: height;
        }

        .rounded-div-wrap.bottom {
          top: unset;
          bottom: 0;
          transform: translateY(99%);
          z-index: 2;
          height: 0vh;
          will-change: height;
        }

        .rounded-div {
          width: 150%;
          content: "";
          display: block;
          position: absolute;
          background: linear-gradient(135deg, #1a0000 0%, #2d1b1b 100%);
          height: 745%;
          left: 50%;
          border-radius: 50%;
          transform: translate(-50%, 0);
        }

        /* Sushi Animation */
        .sushi-animation {
          position: absolute;
          top: 35%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        /* Sushi Roll */
        .sushi-roll {
          position: relative;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        }

        .sushi-rice {
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #fff9f0 0%, #f5e6d3 100%);
          border-radius: 50%;
          z-index: 1;
        }

        .sushi-nori {
          position: absolute;
          width: 90%;
          height: 90%;
          top: 5%;
          left: 5%;
          background: linear-gradient(135deg, #1a3a1a 0%, #2d4a2d 100%);
          border-radius: 50%;
          z-index: 2;
        }

        .sushi-filling {
          position: absolute;
          width: 40%;
          height: 40%;
          top: 30%;
          left: 30%;
          border-radius: 50%;
          z-index: 3;
        }

        .sushi-filling.salmon {
          background: linear-gradient(135deg, #ff8787 0%, #ff6b6b 100%);
          box-shadow: inset 0 2px 10px rgba(255, 255, 255, 0.3);
        }

        .sushi-filling.avocado {
          background: linear-gradient(135deg, #90ee90 0%, #7ec850 100%);
          width: 25%;
          height: 25%;
          top: 37.5%;
          left: 37.5%;
          z-index: 4;
        }

        /* Chopsticks */
        .chopsticks {
          display: flex;
          gap: 12px;
          transform: rotate(-15deg);
        }

        .chopstick {
          width: 8px;
          height: 100px;
          background: linear-gradient(180deg, #d4a574 0%, #8b6f47 100%);
          border-radius: 4px;
          box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.2);
        }

        .chopstick-1 {
          transform: rotate(-5deg);
        }

        .chopstick-2 {
          transform: rotate(5deg);
        }

        /* Loading Words */
        .loading-words {
          position: absolute;
          top: 65%;
          left: 50%;
          transform: translate(-50%, -50%);
          opacity: 0;
          pointer-events: none;
          display: block;
          will-change: opacity;
        }

        .loading-words h2 {
          margin: 0;
          padding: 0;
          color: #fff;
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          display: block;
          opacity: 0;
          padding-left: 0.6em;
          white-space: nowrap;
          padding-right: 0.4em;
          will-change: opacity;
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700;
          text-shadow: 0 2px 20px rgba(255, 107, 107, 0.5);
        }

        .loading-words h2.sushi-word-first,
        .loading-words h2.sushi-word-last {
          opacity: 0;
        }

        .loading-words .dot {
          display: block;
          position: absolute;
          border-radius: 50%;
          background: #ff6b6b;
          left: 0;
          top: 47%;
          bottom: auto;
          width: 10px;
          height: 10px;
          transform: translate(0, 0) scale(1);
          box-shadow: 0 0 15px rgba(255, 107, 107, 0.8);
        }

        .fade-in-content {
          will-change: transform, opacity;
        }

        @media screen and (max-width: 540px) {
          .sushi-roll {
            width: 100px;
            height: 100px;
          }

          .chopstick {
            width: 6px;
            height: 80px;
          }

          .loading-words .dot {
            top: 42%;
          }
        }
      `}</style>
    </>
  );
};

export default SushiLoader;