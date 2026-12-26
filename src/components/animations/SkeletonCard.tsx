'use client'

import { motion } from 'framer-motion'

interface SkeletonCardProps {
  lines?: number
  className?: string
  showAvatar?: boolean
  showImage?: boolean
}

export function SkeletonCard({
  lines = 3,
  className = '',
  showAvatar = false,
  showImage = false,
}: SkeletonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className={`glass-card rounded-2xl p-6 ${className}`}
    >
      <div className="flex items-start gap-4">
        {/* Avatar skeleton */}
        {showAvatar && (
          <div className="skeleton w-12 h-12 rounded-full shrink-0" />
        )}

        {/* Image skeleton */}
        {showImage && (
          <div className="skeleton w-full h-40 rounded-xl mb-4" />
        )}

        <div className="flex-1 min-w-0 space-y-3">
          {/* Title line */}
          <div className="skeleton h-5 rounded-lg w-3/4" />

          {/* Content lines */}
          {Array.from({ length: lines }).map((_, i) => (
            <motion.div
              key={i}
              className="skeleton rounded-lg"
              style={{
                height: 14,
                width: i === lines - 1 ? '55%' : '100%',
                opacity: 1 - i * 0.12,
              }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 py-4 px-4">
      <div className="skeleton h-4 w-24 rounded-lg" />
      <div className="skeleton h-4 w-20 rounded-lg" />
      <div className="skeleton h-4 w-28 rounded-lg" />
      <div className="skeleton h-4 w-20 rounded-lg ml-auto" />
      <div className="skeleton h-6 w-20 rounded-full" />
    </div>
  )
}
