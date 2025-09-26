// src/components/ui/CemexInput.tsx
'use client'
import React, { memo, useState, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { CEMEX_PROFESSIONAL } from '@/constants/cemexProfessional'

export interface CemexInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'className'> {
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
  isDark?: boolean
  type?: React.HTMLInputTypeAttribute
}

const CemexInputBase = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  className = '',
  isDark = false,
  ...rest
}: CemexInputProps) => {
  const [focused, setFocused] = useState(false)

  const handleFocus = useCallback(() => setFocused(true), [])
  const handleBlur = useCallback(() => setFocused(false), [])

  const inputClasses = useMemo(() => {
    const base =
      'w-full px-4 py-3 rounded-xl transition-all duration-300 font-medium ' +
      'focus:outline-none focus:ring-2 hover:shadow-md'

    if (isDark) {
      return [
        base,
        'bg-slate-800 border border-slate-600 text-slate-100 placeholder-slate-500',
        'focus:border-cyan-400/50 focus:ring-cyan-400/20 hover:border-slate-500',
        focused ? `border-cyan-400/50 ${CEMEX_PROFESSIONAL.colors.neon.cyan}` : '',
        className,
      ].join(' ')
    }

    return [
      base,
      'bg-white border border-slate-200 text-slate-900 placeholder-slate-400',
      'focus:border-slate-400 focus:ring-slate-500/20 hover:border-slate-300 shadow-sm',
      focused ? 'border-slate-400' : '',
      className,
    ].join(' ')
  }, [isDark, focused, className])

  return (
    <div className="space-y-2">
      <label className={`block text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Envolver el input en motion.div para animar sin conflictos de tipos */}
      <motion.div
        initial={false}
        animate={{ scale: focused ? 1.005 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <input
          type={type}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          required={required}
          className={inputClasses}
          {...rest}
        />
      </motion.div>
    </div>
  )
}

export const CemexInput = memo(CemexInputBase) // export nombrado
export default CemexInput                       // export default
