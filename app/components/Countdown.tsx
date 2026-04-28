'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface CountdownProps {
  onCapture: () => void
}

export function Countdown({ onCapture }: CountdownProps) {
  const [count, setCount] = useState(3)

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c: number) => {
        if (c <= 1) {
          clearInterval(timer)
          onCapture()
        }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [onCapture])

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ scale: 2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="text-9xl font-bold text-white drop-shadow-lg"
        >
          {count > 0 ? count : '📸'}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}