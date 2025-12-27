'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

interface GameCodeInputProps {
  onSubmit: (code: string) => void
  loading?: boolean
  error?: string
}

export const GameCodeInput: React.FC<GameCodeInputProps> = ({
  onSubmit,
  loading = false,
  error,
}) => {
  const [mounted, setMounted] = useState(false)
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      inputRefs.current[0]?.focus()
    }
  }, [mounted])

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return

    const newCode = [...code]
    newCode[index] = value.toUpperCase()
    setCode(newCode)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when all filled
    if (index === 5 && value) {
      const fullCode = newCode.join('')
      if (fullCode.length === 6) {
        onSubmit(fullCode)
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    if (!mounted) return
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6).toUpperCase()
    const newCode = pastedData.split('').concat(Array(6).fill('')).slice(0, 6)
    setCode(newCode)
    
    if (pastedData.length === 6) {
      onSubmit(pastedData)
    } else {
      inputRefs.current[Math.min(pastedData.length, 5)]?.focus()
    }
  }

  return (
    <div className="w-full">
      <div className="flex gap-2 justify-center mb-4">
        {code.map((digit, index) => (
          <motion.input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={loading}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className={`
              w-12 h-16 sm:w-14 sm:h-18 text-center text-2xl font-bold uppercase
              bg-background-secondary rounded-xl border-2 transition-all
              ${error ? 'border-danger' : 'border-transparent focus:border-primary-500'}
              focus:outline-none disabled:opacity-50
            `}
          />
        ))}
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-danger text-sm text-center"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}
