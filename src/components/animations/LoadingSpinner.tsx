'use client'

import { motion } from 'framer-motion'
import { type ReactNode } from 'react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
  className?: string
}

const sizeMap = {
  sm: 20,
  md: 32,
  lg: 48,
}

export function LoadingSpinner({
  size = 'md',
  text,
  className = '',
}: LoadingSpinnerProps) {
  const spinnerSize = sizeMap[size]

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <motion.div
        className="relative"
        style={{ width: spinnerSize, height: spinnerSize }}
      >
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-[3px] border-emerald-100 dark:border-emerald-900/40"
        />
        {/* Spinning gradient arc */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0%, #10B981 40%, #34D399 60%, transparent 100%)',
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2px))',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2px))',
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        {/* Inner dot */}
        <motion.div
          className="absolute rounded-full bg-emerald-500"
          style={{
            width: spinnerSize * 0.18,
            height: spinnerSize * 0.18,
            top: '50%',
            left: '50%',
            marginTop: -(spinnerSize * 0.09),
            marginLeft: -(spinnerSize * 0.09),
          }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {text && (
        <motion.p
          className="text-sm text-slate-500 dark:text-slate-400 font-medium"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {text}
        </motion.p>
      )}
    </div>
  )
}
