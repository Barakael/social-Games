'use client'

import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: React.ReactNode
  interactive?: boolean
  selected?: boolean
  className?: string
}

export const Card: React.FC<CardProps> = ({
  children,
  interactive = false,
  selected = false,
  className = '',
  onClick,
  ...props
}) => {
  const baseClass = interactive ? 'card-interactive' : 'card'
  const selectedClass = selected ? 'border-2 border-primary-500' : ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${baseClass} ${selectedClass} ${className}`}
      onClick={onClick}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface RoleCardProps {
  roleName: string
  description: string
  revealed?: boolean
  onReveal?: () => void
  className?: string
}

export const RoleCard: React.FC<RoleCardProps> = ({
  roleName,
  description,
  revealed = false,
  onReveal,
  className = '',
}) => {
  const [isFlipped, setIsFlipped] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const handleReveal = () => {
    if (!revealed && onReveal && mounted && typeof window !== 'undefined') {
      setIsFlipped(true)
      if ('vibrate' in navigator) {
        navigator.vibrate([50, 100, 50])
      }
      setTimeout(() => {
        onReveal()
      }, 300)
    }
  }

  return (
    <motion.div
      className={`role-card ${className}`}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: isFlipped ? 180 : 0 }}
      transition={{ duration: 0.6 }}
      style={{ transformStyle: 'preserve-3d' }}
      onClick={handleReveal}
    >
      <div
        style={{
          backfaceVisibility: 'hidden',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
        className="absolute inset-0 flex flex-col items-center justify-center p-8"
      >
        {!revealed ? (
          <>
            <div className="text-6xl mb-4">🎭</div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Your Role</h3>
            <p className="text-text-secondary text-sm">Tap to reveal</p>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-gradient mb-4">{roleName}</h2>
            <p className="text-text-secondary text-center leading-relaxed">{description}</p>
          </>
        )}
      </div>
    </motion.div>
  )
}
