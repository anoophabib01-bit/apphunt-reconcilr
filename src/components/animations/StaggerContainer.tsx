'use client'

import { motion } from 'framer-motion'
import { type ReactNode, type ReactElement, isValidElement } from 'react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
      when: 'beforeChildren',
    },
  },
}

const childVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
}

interface StaggerContainerProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'ul' | 'table'
  stagger?: number
}

export function StaggerContainer({
  children,
  className = '',
  as = 'div',
  stagger = 0.07,
}: StaggerContainerProps) {
  const Comp = motion[as] as React.ElementType
  const childrenArray = Array.isArray(children) ? children : [children]

  const enhancedChildren = childrenArray.map((child, index) => {
    if (isValidElement(child)) {
      const childProps = child.props as Record<string, unknown>
      const childClassName = typeof childProps?.className === 'string'
        ? `${childProps.className}`
        : ''
      return (
        <motion.div key={child.key ?? index} variants={childVariants} className={childClassName}>
          {child}
        </motion.div>
      )
    }
    return (
      <motion.div key={index} variants={childVariants}>
        {child}
      </motion.div>
    )
  })

  return (
    <Comp
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {enhancedChildren}
    </Comp>
  )
}
