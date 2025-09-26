'use client'

import React from 'react'

export type SelectOption = { value: string; label: string }

type Props = {
  /** Texto del label (se renderiza arriba del select). Opcional */
  label?: string
  /** id para asociar el label de forma accesible (recomendado) */
  id?: string
  /** Valor seleccionado */
  value: string
  /** Handler de cambio: entrega el `value` seleccionado */
  onChange: (v: string) => void
  /** Opciones del selector */
  options: SelectOption[]
  /** Placeholder opcional (muestra una opción deshabilitada) */
  placeholder?: string
  /** Dark mode */
  isDark?: boolean
  /** Requerido para validación nativa */
  required?: boolean
  /** Deshabilitado */
  disabled?: boolean
  /** Clases extra para el contenedor */
  className?: string
}

export default function CemexSelect({
  label,
  id,
  value,
  onChange,
  options,
  placeholder = 'Selecciona una opción',
  isDark = false,
  required = false,
  disabled = false,
  className = '',
}: Props) {
  const base =
    'w-full px-4 py-3 pr-10 rounded-xl transition-all duration-200 font-medium outline-none appearance-none bg-clip-padding'

  const light =
    'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 hover:border-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-500/20 shadow-sm'

  const dark =
    'bg-slate-800 border border-slate-600 text-slate-100 placeholder-slate-500 hover:border-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20'

  const disabledCls = disabled
    ? isDark
      ? 'opacity-60 cursor-not-allowed'
      : 'opacity-60 cursor-not-allowed'
    : ''

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className={`block text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          required={required}
          aria-invalid={required && !value ? true : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={`${base} ${isDark ? dark : light} ${disabledCls}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Chevron */}
        <svg
          className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 ${
            isDark ? 'text-slate-300' : 'text-slate-500'
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </div>
  )
}
