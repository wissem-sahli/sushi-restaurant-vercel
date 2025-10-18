import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './transition.css'

const anim = {
    initial: {
        opacity: 0
    },
    open: (i) => ({
        opacity: 1,
        transition: { duration: 0.3, delay: 0.03 * i }
    }),
    closed: (i) => ({
        opacity: 0,
        transition: { duration: 0.3, delay: 0.03 * i }
    })
}

const PixelTransition = ({ isActive, onTransitionComplete, children }) => {
    const [blocks, setBlocks] = useState([])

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
                onAnimationComplete={index === shuffledIndexes.length - 1 ? onTransitionComplete : undefined}
            />
        ))
    }

    useEffect(() => {
        setBlocks(generateBlocks())
        
        const handleResize = () => {
            setBlocks(generateBlocks())
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className="pixel-transition-container">
            {/* Page Content */}
            <div className="page-content">
                {children}
            </div>

            {/* Pixel Overlay */}
            <AnimatePresence mode="wait">
                {isActive && (
                    <div className="pixel-overlay active">
                        <div className="pixel-background">
                            {[...Array(20)].map((_, index) => (
                                <div key={index} className="pixel-column">
                                    {blocks}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default PixelTransition