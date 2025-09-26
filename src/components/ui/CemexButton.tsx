// src/components/ui/CemexButton.tsx
'use client'

import React, { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import { CEMEX_PROFESSIONAL } from '@/constants/cemexProfessional'

export interface CemexButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'neon'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  isLoading?: boolean
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  className?: string
  isDark?: boolean
  /** <- para permitir type="submit" | "button" | "reset" */
  type?: 'button' | 'submit' | 'reset'
}

export const CemexButton = memo(({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  isLoading = false,
  onClick,
  className = '',
  isDark = false,
  type = 'button',
}: CemexButtonProps) => {
  const sizeClasses = useMemo(() => ({
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }), [])

  const getVariantClasses = useMemo(() => {
    if (isDark) {
      switch (variant) {
        case 'primary':
          return `bg-slate-200 text-slate-900 hover:bg-white shadow-lg hover:shadow-xl border-0 focus:ring-cyan-400/50
                  hover:${CEMEX_PROFESSIONAL.colors.neon.cyan} transition-all duration-300`
        case 'secondary':
          return 'bg-slate-700 text-slate-200 hover:bg-slate-600 border border-slate-600 focus:ring-purple-400/50'
        case 'outline':
          return `bg-transparent text-slate-300 border border-slate-600 hover:bg-slate-800/50 focus:ring-cyan-400/50
                  hover:border-cyan-400/50 hover:text-cyan-400 hover:${CEMEX_PROFESSIONAL.colors.neon.cyan}`
        case 'ghost':
          return 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border-0 focus:ring-purple-400/50'
        case 'danger':
          return `bg-red-600 text-white hover:bg-red-500 shadow-lg hover:shadow-xl border-0 focus:ring-red-400/50
                  hover:${CEMEX_PROFESSIONAL.colors.neon.red}`
        case 'neon':
          return `bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:from-cyan-400 hover:to-purple-500
                  border-0 ${CEMEX_PROFESSIONAL.colors.neon.cyan} hover:${CEMEX_PROFESSIONAL.colors.neon.purple}
                  shadow-lg hover:shadow-xl transition-all duration-300`
        default:
          return ''
      }
    } else {
      switch (variant) {
        case 'primary':
          return 'bg-slate-700 text-white hover:bg-slate-600 shadow-lg hover:shadow-xl border-0 focus:ring-slate-500/30'
        case 'secondary':
          return 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 focus:ring-slate-500/30'
        case 'outline':
          return 'bg-transparent text-slate-700 border border-slate-300 hover:bg-slate-50 focus:ring-slate-500/30'
        case 'ghost':
          return 'bg-transparent text-slate-600 hover:text-slate-700 hover:bg-slate-50 border-0 focus:ring-slate-500/30'
        case 'danger':
          return 'bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-xl border-0 focus:ring-red-500/30'
        case 'neon':
          return `bg-gradient-to-r from-slate-700 to-slate-800 text-white hover:from-slate-600 hover:to-slate-700
                  border border-slate-600 shadow-lg hover:shadow-xl focus:ring-slate-500/30`
        default:
          return ''
      }
    }
  }, [isDark, variant])

  const animationProps = useMemo(() => ({
    whileHover: disabled ? {} : { scale: 1.02 },
    whileTap: disabled ? {} : { scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 25 },
  }), [disabled])

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      {...animationProps}
      className={`
        ${sizeClasses[size]} ${getVariantClasses}
        font-semibold rounded-xl transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-offset-1
        inline-flex items-center justify-center gap-2 relative overflow-hidden ${className}
      `}
    >
      {variant === 'neon' && !disabled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          animate={{ x: [-100, 100] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
      )}
      {isLoading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </motion.button>
  )
})
