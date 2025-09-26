'use client'

import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { CemexButton } from '@/components/ui/CemexButton'
import CemexInput from '@/components/ui/CemexInput'
import CemexSelect, { type SelectOption } from '@/components/ui/CemexSelect'
import { CEMEX_PROFESSIONAL } from '@/constants/cemexProfessional'
import type { BulkForm, Company } from '../MainContent'

type Props = {
  isDark: boolean
  isProcessing: boolean
  bulkForm: BulkForm
  setBulkForm: React.Dispatch<React.SetStateAction<BulkForm>>
  handleBulkSubmit: (e: React.FormEvent) => Promise<void>
  companies: Company[]
}

export default function BulkSection({
  isDark,
  isProcessing,
  bulkForm,
  setBulkForm,
  handleBulkSubmit,
  companies,
}: Props) {
  const formRef = useRef<HTMLFormElement | null>(null)

  // ✅ Mostrar nombre + code en el label
  const companyOptions: SelectOption[] =
    companies?.map((c) => ({ value: c.companyId, label: `${c.name} (${c.code})` })) ?? []

  // ✅ Sincroniza companyId y code
  const handleCompanyChange = (companyId: string) => {
    const found = companies.find(c => c.companyId === companyId)
    setBulkForm(prev => ({ ...prev, companyId, code: found?.code || '' }))
  }

  const cardCls = isDark
    ? `bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-2xl shadow-blue-500/10 ${CEMEX_PROFESSIONAL.colors.neon.purple}`
    : 'bg-gradient-to-br from-white/98 to-slate-50/98 backdrop-blur-xl border border-slate-200/60 shadow-2xl shadow-blue-500/8'

  const sideCardCls = isDark
    ? `bg-gradient-to-br from-slate-700/80 to-slate-800/80 backdrop-blur-xl border border-slate-600/50 shadow-xl shadow-cyan-500/5 ${CEMEX_PROFESSIONAL.colors.neon.cyan}`
    : 'bg-gradient-to-br from-slate-50/90 to-white/90 backdrop-blur-xl border border-slate-200/50 shadow-xl shadow-blue-500/5'

  // ✅ Requiere companyId, code y fechas
  const isFormValid = Boolean(bulkForm.companyId && bulkForm.code && bulkForm.fecha_inicio && bulkForm.fecha_final)

  return (
    <div className="w-full max-w-7xl mx-auto px-4 space-y-6">
      {/* Compact Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <div className="flex items-center justify-center gap-4 mb-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`p-3 rounded-xl ${
              isDark
                ? 'bg-gradient-to-br from-blue-500/20 to-indigo-600/20 border border-blue-400/40'
                : 'bg-gradient-to-br from-blue-500/15 to-indigo-600/15 border border-blue-400/30'
            } shadow-lg`}
          >
            <div className={`w-6 h-6 ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7,10 12,15 17,10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </div>
          </motion.div>

          <div className="text-left">
            <h2 className={`text-3xl font-black bg-gradient-to-r ${
              isDark
                ? 'from-blue-300 via-indigo-300 to-cyan-300'
                : 'from-blue-600 via-indigo-600 to-purple-600'
            } bg-clip-text text-transparent leading-tight`}>
              Descarga Masiva
            </h2>
            <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Sistema de procesamiento empresarial
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isDark ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' : 'bg-blue-500/10 text-blue-700 border border-blue-500/20'
          }`}>
            Procesamiento Masivo
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isDark ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20'
          }`}>
            Hasta 5,000 registros
          </div>
        </div>
      </motion.div>

      {/* Main Layout */}
      <div className="grid grid-cols-4 gap-6">
        {/* Main Form - Compact */}
        <div className="col-span-3">
          <motion.form
            ref={formRef}
            onSubmit={handleBulkSubmit}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`p-6 rounded-2xl transition-all duration-500 hover:shadow-3xl ${cardCls}`}
          >
            <div className="space-y-5">
              {/* Form Header */}
              <div className="mb-4 pb-3 border-b border-slate-200/20">
                <h3 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                  Configuración de Descarga Masiva
                </h3>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Configure los parámetros para el procesamiento masivo
                </p>
              </div>

              {/* Row 1: Company + Client */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CemexSelect
                  label="Compañía Emisora"
                  isDark={isDark}
                  required
                  value={bulkForm.companyId}
                  onChange={handleCompanyChange}
                  options={companyOptions}
                  placeholder={companies.length ? 'Selecciona compañía' : 'Cargando…'}
                />

                <CemexInput
                  label="Cliente CEMEX (Opcional)"
                  value={bulkForm.cliente_id}
                  onChange={(e) => setBulkForm((prev) => ({ ...prev, cliente_id: e.target.value }))}
                  placeholder="ID del cliente corporativo"
                  isDark={isDark}
                />
              </div>

              {/* Row 2: Start and End Dates */}
              <div className="grid grid-cols-2 gap-4">
                <CemexInput
                  label="Fecha de Inicio"
                  type="date"
                  value={bulkForm.fecha_inicio}
                  onChange={(e) => setBulkForm((prev) => ({ ...prev, fecha_inicio: e.target.value }))}
                  required
                  isDark={isDark}
                />
                <CemexInput
                  label="Fecha Final"
                  type="date"
                  value={bulkForm.fecha_final}
                  onChange={(e) => setBulkForm((prev) => ({ ...prev, fecha_final: e.target.value }))}
                  required
                  isDark={isDark}
                />
              </div>

              {/* Compact Technical Note */}
              <div className={`text-sm rounded-xl px-4 py-3 border transition-all duration-300 ${
                isDark
                  ? 'text-slate-300 border-slate-600/50 bg-gradient-to-r from-slate-800/60 to-slate-700/60'
                  : 'text-slate-700 border-slate-300/50 bg-gradient-to-r from-slate-50/80 to-white/80'
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`p-1.5 rounded-lg ${isDark ? 'bg-blue-500/20' : 'bg-blue-500/10'}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-blue-500">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 6v6l4 2"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2 text-sm">Especificaciones del Proceso</h4>
                    <ul className="space-y-1 text-xs font-medium">
                      <li className="flex items-center gap-2">
                        <div className={`w-1 h-1 rounded-full ${isDark ? 'bg-cyan-400' : 'bg-blue-500'}`} />
                        <span><span className="font-semibold">Búsqueda por cliente</span> requiere compañía y rango de fechas.</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className={`w-1 h-1 rounded-full ${isDark ? 'bg-cyan-400' : 'bg-blue-500'}`} />
                        <span>La fecha final se ajusta automáticamente a <code className={`px-1 py-0.5 rounded text-xs font-mono ${isDark ? 'bg-slate-700 text-cyan-300' : 'bg-slate-200 text-slate-800'}`}>23:59:59.999</code>.</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className={`w-1 h-1 rounded-full ${isDark ? 'bg-cyan-400' : 'bg-blue-500'}`} />
                        <span>Máximo <span className="font-semibold">5,000 registros</span> por operación.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Submit Section */}
              <div className={`border-t ${isDark ? 'border-slate-700/50' : 'border-slate-200/50'} pt-4`}>
                <div className="flex items-center justify-between">
                  <div>
                    {isFormValid ? (
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                        isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-500/10 text-emerald-700'
                      }`}>
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                        Formulario Válido
                      </div>
                    ) : (
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                        isDark ? 'text-slate-500' : 'text-slate-600'
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-slate-600' : 'bg-slate-400'}`} />
                        Complete los campos obligatorios
                      </div>
                    )}
                  </div>

                  <CemexButton
                    size="lg"
                    disabled={isProcessing || !isFormValid}
                    isLoading={isProcessing}
                    className="px-6 py-3 text-sm font-bold"
                    variant={isDark ? 'neon' : 'primary'}
                    isDark={isDark}
                    onClick={() => formRef.current?.requestSubmit()}
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Procesando…
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7,10 12,15 17,10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Iniciar Descarga Masiva
                      </div>
                    )}
                  </CemexButton>
                </div>
              </div>
            </div>
          </motion.form>
        </div>

        {/* Compact Side Panel */}
        <div className="col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`p-4 rounded-2xl transition-all duration-700 hover:shadow-2xl ${sideCardCls}`}
          >
            {/* Header */}
            <div className="mb-4">
              <div className={`inline-flex p-2 rounded-lg mb-3 ${
                isDark ? 'bg-cyan-500/20' : 'bg-blue-500/10'
              }`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`w-4 h-4 ${isDark ? 'text-cyan-400' : 'text-blue-600'}`}>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                Especificaciones Técnicas
              </h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Límites y características del sistema
              </p>
            </div>

            {/* Compact Specifications */}
            <ul className="space-y-3">
              {[
                { icon: '📊', label: 'Máximo 5,000 registros', desc: 'Por consulta individual' },
                { icon: '📅', label: 'Rango: 90 días máximo', desc: 'Período de consulta' },
                { icon: '📦', label: 'Formato: ZIP optimizado', desc: 'Compresión avanzada' },
                { icon: '⏱️', label: 'Tiempo estimado: 2–15 min', desc: 'Según volumen de datos' }
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className={`group p-3 rounded-lg transition-all duration-300 hover:scale-102 ${
                    isDark
                      ? 'bg-slate-800/50 hover:bg-slate-700/50 border border-slate-600/30'
                      : 'bg-white/50 hover:bg-white/80 border border-slate-200/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-base flex-shrink-0">{item.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className={`font-semibold text-xs ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                        {item.label}
                      </div>
                      <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* Processing Status */}
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`mt-4 p-3 rounded-lg border ${
                  isDark
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500/30'
                    : 'bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-blue-500/20'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full animate-pulse ${isDark ? 'bg-cyan-400' : 'bg-blue-500'}`} />
                  <span className={`text-xs font-semibold ${isDark ? 'text-cyan-400' : 'text-blue-600'}`}>
                    Procesando descarga masiva...
                  </span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
