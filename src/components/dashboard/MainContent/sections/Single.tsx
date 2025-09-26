'use client'

import { motion } from 'framer-motion'
import { CemexButton } from '@/components/ui/CemexButton'
import CemexSelect from '@/components/ui/CemexSelect'
import { CEMEX_PROFESSIONAL } from '@/constants/cemexProfessional'
import type { Company, SingleForm } from '../MainContent'

type Props = {
  isDark: boolean
  isProcessing: boolean
  singleForm: SingleForm
  setSingleForm: React.Dispatch<React.SetStateAction<SingleForm>>
  handleSingleSubmit: (e: React.FormEvent) => Promise<void>
  companies: Company[]
}

export default function Single({
  isDark,
  isProcessing,
  singleForm,
  setSingleForm,
  handleSingleSubmit,
  companies,
}: Props) {
  const cardCls = isDark
    ? `bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-2xl shadow-purple-500/10 ${CEMEX_PROFESSIONAL.colors.neon.purple}`
    : 'bg-gradient-to-br from-white/98 to-slate-50/98 backdrop-blur-xl border border-slate-200/60 shadow-2xl shadow-indigo-500/8'

  // Helpers: mantener sincronizados companyId y code
  const syncByCompanyId = (companyId: string) => {
    const m = companies.find(c => c.companyId === companyId)
    setSingleForm(prev => ({
      ...prev,
      companyId,
      code: m?.code ?? prev.code ?? '',
    }))
  }

  const syncByCode = (code: string) => {
    const m = companies.find(c => c.code === code)
    setSingleForm(prev => ({
      ...prev,
      code,
      companyId: m?.companyId ?? prev.companyId ?? '',
    }))
  }

  const showCompany = singleForm.search_type === 'documento'
  const showCode = singleForm.search_type === 'cufe'

  return (
    <div className="w-full max-w-5xl mx-auto px-4 space-y-6">
      {/* Header */}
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
                ? 'bg-gradient-to-br from-purple-500/20 to-pink-600/20 border border-purple-400/40'
                : 'bg-gradient-to-br from-purple-500/15 to-indigo-600/15 border border-purple-400/30'
            } shadow-lg`}
          >
            <div className={`w-6 h-6 ${isDark ? 'text-purple-300' : 'text-purple-600'}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
            </div>
          </motion.div>

          <div className="text-left">
            <h1 className={`text-3xl font-black bg-gradient-to-r ${
              isDark
                ? 'from-purple-300 via-pink-300 to-cyan-300'
                : 'from-purple-600 via-pink-600 to-indigo-600'
            } bg-clip-text text-transparent leading-tight`}>
              Búsqueda Individual
            </h1>
            <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Localización rápida y precisa de documentos
            </p>
          </div>
        </div>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`rounded-2xl p-6 transition-all duration-500 hover:shadow-3xl ${cardCls}`}
      >
        <form
          onSubmit={(e) => {
            const errors: string[] = []

            if (singleForm.search_type === 'documento') {
              if (!singleForm.numero_documento?.trim()) errors.push('Número de documento es obligatorio')
              if (!singleForm.companyId) errors.push('Compañía es obligatoria')
              if (!singleForm.code) errors.push('Código de emisor es obligatorio')
            } else {
              if (!singleForm.cufe?.trim()) errors.push('CUFE es obligatorio')
              if (!singleForm.code) errors.push('Código de emisor es obligatorio')
              if (!singleForm.companyId) errors.push('Compañía es obligatoria')
            }

            if (errors.length) {
              e.preventDefault()
              alert(errors.join('\n'))
              return
            }

            e.preventDefault()
            void handleSingleSubmit(e)
          }}
          className="space-y-6"
        >
          {/* Método */}
          <div>
            <h3 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'} mb-3`}>
              Método de Búsqueda
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {([
                { value: 'cufe', label: 'CUFE', desc: 'Código único', icon: '🔍' },
                { value: 'documento', label: 'Documento', desc: 'Número factura', icon: '📄' },
              ] as const).map((opt) => (
                <motion.label
                  key={opt.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 backdrop-blur-sm
                    ${singleForm.search_type === opt.value
                      ? (isDark
                          ? 'border-cyan-400/50 bg-slate-700/60'
                          : 'border-slate-700 bg-slate-50 shadow-lg')
                      : (isDark
                          ? 'border-slate-600/40 bg-slate-800/40 hover:border-slate-500/50'
                          : 'border-slate-300/40 bg-white/60 hover:border-slate-400/50')}
                  `}
                >
                  <input
                    type="radio"
                    name="search_type"
                    value={opt.value}
                    className="sr-only"
                    checked={singleForm.search_type === opt.value}
                    onChange={(e) =>
                      setSingleForm(prev => ({
                        ...prev,
                        search_type: e.target.value as SingleForm['search_type'],
                        // Limpia SOLO los campos de entrada, conserva companyId/code sincronizados
                        cufe: e.target.value === 'cufe' ? prev.cufe : '',
                        numero_documento: e.target.value === 'documento' ? prev.numero_documento : '',
                      }))
                    }
                  />
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-700/50' : 'bg-slate-100/50'}`}>
                      {opt.icon}
                    </div>
                    <div className="text-left">
                      <div className={`font-bold text-sm ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                        {opt.label}
                      </div>
                      <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{opt.desc}</div>
                    </div>
                  </div>
                </motion.label>
              ))}
            </div>
          </div>

          {/* Campos */}
          <motion.div
            key={singleForm.search_type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {singleForm.search_type === 'cufe' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className={`block text-sm font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                    CUFE de la Factura Electrónica <span className="text-red-400">*</span>
                  </label>
                  <input
                    value={singleForm.cufe}
                    onChange={(e) =>
                      setSingleForm(prev => ({
                        ...prev,
                        cufe: e.target.value.toUpperCase().trimStart(),
                      }))
                    }
                    placeholder="Ingrese código CUFE"
                    className={`
                      w-full px-4 py-3 rounded-xl font-medium transition-all duration-300 border
                      ${isDark ? 'bg-slate-800 border-slate-600 text-slate-100' : 'bg-white border-slate-300 text-slate-800'}
                      focus:outline-none focus:ring-2 ${isDark ? 'focus:ring-cyan-400/30' : 'focus:ring-cyan-500/30'}
                    `}
                  />
                </div>

                {/* Selector por CODE (solo CUFE) */}
                {showCode && (
                  <CemexSelect
                    label="Código Emisor *"
                    value={singleForm.code || ''}
                    onChange={syncByCode}
                    options={companies.map((c) => ({ value: c.code, label: `${c.name} (${c.code})` }))}
                    placeholder={companies.length ? 'Seleccione código' : 'Cargando…'}
                    required
                    isDark={isDark}
                  />
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className={`block text-sm font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                    Número de Documento <span className="text-red-400">*</span>
                  </label>
                  <input
                    value={singleForm.numero_documento}
                    onChange={(e) =>
                      setSingleForm(prev => ({ ...prev, numero_documento: e.target.value.trimStart() }))
                    }
                    placeholder="Ingrese número de documento"
                    className={`
                      w-full px-4 py-3 rounded-xl font-medium transition-all duration-300 border
                      ${isDark ? 'bg-slate-800 border-slate-600 text-slate-100' : 'bg-white border-slate-300 text-slate-800'}
                      focus:outline-none focus:ring-2 ${isDark ? 'focus:ring-purple-400/30' : 'focus:ring-purple-500/30'}
                    `}
                  />
                </div>

                {/* Selector de compañía (solo DOCUMENTO) */}
                {showCompany && (
                  <CemexSelect
                    label="Compañía *"
                    value={singleForm.companyId || ''}
                    onChange={syncByCompanyId}
                    options={companies.map((c) => ({ value: c.companyId, label: c.name }))}
                    placeholder={companies.length ? 'Seleccione compañía' : 'Cargando…'}
                    required
                    isDark={isDark}
                  />
                )}
              </div>
            )}
          </motion.div>

          {/* Submit */}
          <div className={`border-t ${isDark ? 'border-slate-700/50' : 'border-slate-200/50'} pt-4`}>
            <div className="flex items-center justify-between">
              <div>
                {((singleForm.search_type === 'cufe' && singleForm.cufe.trim() && singleForm.code && singleForm.companyId) ||
                  (singleForm.search_type === 'documento' && singleForm.numero_documento.trim() && singleForm.companyId && singleForm.code)) ? (
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                    isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-500/10 text-emerald-700'
                  }`}>
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    Listo
                  </div>
                ) : (
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                    isDark ? 'text-slate-500' : 'text-slate-600'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-slate-600' : 'bg-slate-400'}`} />
                    Complete los campos
                  </div>
                )}
              </div>

              <CemexButton
                size="lg"
                disabled={isProcessing}
                isLoading={isProcessing}
                className="px-6 py-3 text-sm font-bold"
                variant={isDark ? 'neon' : 'primary'}
                isDark={isDark}
                onClick={(e) => {
                  const form = (e.currentTarget as HTMLButtonElement).closest('form')
                  if (form) form.requestSubmit()
                }}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Buscando...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <circle cx="11" cy="11" r="8"/>
                      <path d="M21 21l-4.35-4.35"/>
                    </svg>
                    Buscar y Descargar
                  </div>
                )}
              </CemexButton>
            </div>
          </div>
        </form>
      </motion.div>

      {/* Estado de procesamiento */}
      {isProcessing && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`p-4 rounded-xl border text-center ${
            isDark
              ? 'bg-slate-800/90 border-slate-700/50'
              : 'bg-white/90 border-slate-200/50'
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-purple-400' : 'bg-indigo-500'}`} style={{ animationDelay: '0ms' }} />
            <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-pink-400' : 'bg-purple-500'}`} style={{ animationDelay: '150ms' }} />
            <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-cyan-400' : 'bg-blue-500'}`} style={{ animationDelay: '300ms' }} />
          </div>
          <span className={`text-base font-semibold ${isDark ? 'text-purple-300' : 'text-indigo-700'}`}>
            Procesando búsqueda...
          </span>
        </motion.div>
      )}
    </div>
  )
}
