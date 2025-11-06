import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './transition.css'

const PixelTransition = ({ isActive, onCovered, onTransitionComplete, children }) => {
    const [phase, setPhase] = useState('idle') // 'idle' | 'entering' | 'exiting'

    useEffect(() => {
        if (isActive) setPhase('entering')
        else setPhase('idle')
    }, [isActive])

    useEffect(() => {
        return () => setPhase('idle')
    }, [])

    const handleEnterComplete = () => {
        try {
            if (typeof onCovered === 'function') onCovered()
        } catch (e) {}

        setTimeout(() => setPhase('exiting'), 400)
    }

    const handleExitComplete = () => {
        try {
            if (typeof onTransitionComplete === 'function') onTransitionComplete()
        } catch (e) {}
        setPhase('idle')
    }

    return (
        <div className="window-transition-container">
            <div className="page-content">{children}</div>

            <AnimatePresence mode="wait">
                {phase !== 'idle' && (
                    <motion.div
                        key="transition-overlay" // Keep same key throughout
                        className="window-overlay"
                        initial={{ x: '-100%' }}
                        animate={phase === 'entering' ? { x: '0%' } : { x: '100%' }}
                        exit={{ x: '100%' }} // Add explicit exit animation
                        transition={{ duration: phase === 'entering' ? 0.4 : 0.5, ease: 'easeInOut' }}
                        onAnimationComplete={() => {
                            if (phase === 'entering') handleEnterComplete()
                            else if (phase === 'exiting') handleExitComplete()
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}

export default PixelTransition