/*src/components/dashboard/MainContent/MainContent.tsx*/

'use client'

import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import Overview from './sections/Overview'
import BulkSection from './sections/Bulk'
import SingleSection from './sections/Single'
import History from './sections/History'

export type ActiveSection = 'overview' | 'bulk' | 'single' | 'history'

export type Stats = {
  total: number
  completed: number
  processing: number
  failed: number
  monthly_records: number
}

/** 🔹 Company ahora incluye code */
export type Company = { name: string; companyId: string; code: string }

/** 🔹 BulkForm ahora incluye code (además de companyId) */
export type BulkForm = {
  companyId: string
  code: string
  cliente_id: string
  fecha_inicio: string
  fecha_final: string
}

/** 🔹 En Single, companyId (documento) y code (CUFE) son opcionales según el tipo */
export type SingleForm = {
  cufe: string
  numero_documento: string
  search_type: 'cufe' | 'documento'
  companyId?: string   // para búsqueda por documento
  code?: string        // para búsqueda por CUFE
}

type Notification = { type: 'success' | 'error'; message: string } | null

type Props = {
  isDark: boolean
  isTransitioning: boolean
  notification: Notification

  activeSection: ActiveSection
  setActiveSection: (s: ActiveSection) => void

  stats: Stats
  tasks: any[]
  loadTasks: () => Promise<void>

  // Masivo
  isProcessing: boolean
  bulkForm: BulkForm
  setBulkForm: React.Dispatch<React.SetStateAction<BulkForm>>
  handleBulkSubmit: (e: React.FormEvent) => Promise<void>

  // Compañías (para Bulk y Single)
  companies: Company[]

  // Individual
  singleForm: SingleForm
  setSingleForm: React.Dispatch<React.SetStateAction<SingleForm>>
  handleSingleSubmit: (e: React.FormEvent) => Promise<void>

  // Historial
  handleDownload: (task: any) => void
  handleDelete: (task: any) => Promise<void>
}

export default function MainContent(props: Props) {
  const {
    isDark,
    isTransitioning: _isTransitioning, // reservado por si se usa después
    notification,
    activeSection,
    setActiveSection,
    stats,
    tasks,
    loadTasks,
    isProcessing,
    bulkForm,
    setBulkForm,
    handleBulkSubmit,
    companies,
    singleForm,
    setSingleForm,
    handleSingleSubmit,
    handleDownload,
    handleDelete,
  } = props

  const containerCls = `
    flex-1 overflow-y-auto p-8 lg:p-10
    ${isDark ? 'text-slate-100' : 'text-slate-900'}
  `

  return (
    <div className={containerCls}>
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className={`
              mb-6 rounded-xl border px-4 py-3 text-sm font-medium
              ${
                notification.type === 'success'
                  ? isDark
                    ? 'bg-emerald-900/30 border-emerald-700 text-emerald-300'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : isDark
                    ? 'bg-red-900/30 border-red-700 text-red-300'
                    : 'bg-red-50 border-red-200 text-red-700'
              }
            `}
          >
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {activeSection === 'overview' && (
              <Overview
                isDark={isDark}
                stats={stats}
                tasks={tasks}
                setActiveSection={setActiveSection}
                loadTasks={loadTasks}
              />
            )}

            {activeSection === 'bulk' && (
              <BulkSection
                isDark={isDark}
                isProcessing={isProcessing}
                bulkForm={bulkForm}
                setBulkForm={setBulkForm}
                handleBulkSubmit={handleBulkSubmit}
                companies={companies} // ✅ pasa compañías a Bulk
              />
            )}

            {activeSection === 'single' && (
              <SingleSection
                isDark={isDark}
                isProcessing={isProcessing}
                singleForm={singleForm}
                setSingleForm={setSingleForm}
                handleSingleSubmit={handleSingleSubmit}
                companies={companies} // ✅ pasa compañías a Single
              />
            )}

            {activeSection === 'history' && (
              <History
                isDark={isDark}
                tasks={tasks}
                loadTasks={loadTasks}
                handleDownload={handleDownload}
                handleDelete={handleDelete}
                setActiveSection={setActiveSection}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
