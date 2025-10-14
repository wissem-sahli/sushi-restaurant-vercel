import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const anim = {
    initial: {
        opacity: 0
    },
    open: (i) => ({
        opacity: 1,
        transition: { duration: 0, delay: 0.03 * i }
    }),
    closed: (i) => ({
        opacity: 0,
        transition: { duration: 0, delay: 0.03 * i }
    })
}

const PixelTransition = ({ isActive, onTransitionComplete, children }) => {
    const [blocks, setBlocks] = useState([])
    const [showContent, setShowContent] = useState(false)

    const shuffle = (a) => {
        const array = [...a]
        let j, x, i
        for (i = array.length - 1; i > 0; i--) {
            j = Math.floor(Math.random() * (i + 1))
            x = array[i]
            array[i] = array[j]
            array[j] = x
        }
        return array
    }

    const generateBlocks = () => {
        if (typeof window === 'undefined') return []

        const { innerWidth, innerHeight } = window
        const blockSize = innerWidth * 0.05
        const nbOfBlocks = Math.ceil(innerHeight / blockSize)
        const shuffledIndexes = shuffle([...Array(nbOfBlocks)].map((_, i) => i))

        return shuffledIndexes.map((randomIndex, index) => (
            <motion.div
                key={index}
                className="pixel-block"
                variants={anim}
                initial="initial"
                animate={isActive ? "open" : "closed"}
                custom={randomIndex}
                onAnimationComplete={index === shuffledIndexes.length - 1 ? handleAnimationComplete : undefined}
            />
        ))
    }

    const handleAnimationComplete = () => {
        if (!isActive) {
            setShowContent(false)
        } else {
            setShowContent(true)
        }
        onTransitionComplete?.()
    }

    useEffect(() => {
        setBlocks(generateBlocks())
        
        const handleResize = () => {
            setBlocks(generateBlocks())
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    useEffect(() => {
        if (isActive) {
            setShowContent(false)
        }
    }, [isActive])

    return (
        <div className="pixel-transition-container">
            {/* Page Content */}
            <AnimatePresence mode="wait">
                {showContent && children && (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="page-content"
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Pixel Overlay */}
            <div className={`pixel-overlay ${isActive ? 'active' : ''}`}>
                <div className="pixel-background">
                    {[...Array(20)].map((_, index) => (
                        <div key={index} className="pixel-column">
                            {blocks}
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .pixel-transition-container {
                    position: relative;
                    width: 100%;
                    min-height: 100vh;
                }
                
                .page-content {
                    position: relative;
                    z-index: 0;
                }
                
                .pixel-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100vh;
                    pointer-events: none;
                    z-index: 1000;
                    opacity: 0;
                    visibility: hidden;
                    transition: opacity 0.3s ease, visibility 0.3s ease;
                }
                
                .pixel-overlay.active {
                    opacity: 1;
                    visibility: visible;
                }
                
                .pixel-background {
                    display: flex;
                    height: 100vh;
                    width: 100%;
                    overflow: hidden;
                    position: relative;
                }
                
                .pixel-column {
                    width: 5vw;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                }
                
                .pixel-block {
                    width: 100%;
                    height: 5vw;
                    background-color: #ff6a00;
                }
            `}</style>
        </div>
    )
}

export default PixelTransition