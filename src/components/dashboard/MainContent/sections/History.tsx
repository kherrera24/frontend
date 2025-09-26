'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CemexButton } from '@/components/ui/CemexButton'
import { CemexIcons } from '@/constants/icons'                 // ✅ única fuente de iconos
import { CEMEX_PROFESSIONAL } from '@/constants/cemexProfessional'
import { formatDateTime, formatNumber } from '@/lib/format'
import type { DownloadTask } from '@/lib/normalizeTask'
import type { ActiveSection } from '../MainContent'

type Props = {
  isDark: boolean
  tasks: DownloadTask[]
  loadTasks: () => Promise<void>
  handleDownload: (task: DownloadTask) => void
  handleDelete: (task: DownloadTask) => Promise<void>
  setActiveSection: (s: ActiveSection) => void
}

export default function History({
  isDark,
  tasks,
  loadTasks,
  handleDownload,
  handleDelete,
  setActiveSection,
}: Props) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-4xl font-black mb-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
            Historial de Operaciones
          </h2>
          <p className={`text-lg font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Gestión completa • {tasks.length} operaciones registradas
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <CemexButton size="lg" onClick={() => void loadTasks()} variant={isDark ? 'neon' : 'primary'} isDark={isDark}>
            <CemexIcons.Refresh />
            Actualizar
          </CemexButton>
        </motion.div>
      </div>

      {tasks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center py-16"
        >
          <div
            className={`w-32 h-32 mx-auto rounded-2xl flex items-center justify-center mb-8 ${
              isDark
                ? `bg-slate-700 text-slate-400 ${CEMEX_PROFESSIONAL.colors.neon.purple}`
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {/* Forzamos tamaño del svg para que se vea siempre */}
            <div className="[&>svg]:w-12 [&>svg]:h-12">
              <CemexIcons.History />
            </div>
          </div>
          <h3 className={`text-3xl font-bold mb-4 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
            Sin Operaciones Registradas
          </h3>
          <p className={`text-lg mb-8 max-w-md mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Inicia tus primeras operaciones para ver el análisis completo
          </p>
          <div className="flex justify-center space-x-6">
            <CemexButton
              size="lg"
              onClick={() => setActiveSection('bulk')}
              variant={isDark ? 'neon' : 'primary'}
              isDark={isDark}
            >
              Descarga Masiva
            </CemexButton>
            <CemexButton
              variant="secondary"
              size="lg"
              onClick={() => setActiveSection('single')}
              isDark={isDark}
            >
              Búsqueda Individual
            </CemexButton>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`rounded-2xl overflow-hidden shadow-xl border ${
            isDark
              ? `bg-slate-800/60 backdrop-blur-sm border-slate-700/50 ${CEMEX_PROFESSIONAL.colors.neon.cyan}`
              : 'bg-white/60 backdrop-blur-sm border-slate-200'
          }`}
        >
          {/* Header tabla */}
          <div className={`px-8 py-6 border-b ${isDark ? 'border-slate-700/50 bg-slate-700/60' : 'border-slate-200 bg-slate-50/60'}`}>
            <div className={`grid grid-cols-12 gap-6 text-sm font-bold uppercase tracking-wide ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <div className="col-span-3">Información</div>
              <div className="col-span-4">Parámetros</div>
              <div className="col-span-2">Estado</div>
              <div className="col-span-2">Progreso</div>
              <div className="col-span-1">Acciones</div>
            </div>
          </div>

          {/* Body tabla */}
          <div className={`${isDark ? 'divide-slate-700/50' : 'divide-slate-200'} divide-y`}>
            {tasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  scale: 1.001,
                }}
                className="px-8 py-6 grid grid-cols-12 gap-6 items-center"
              >
                {/* Info */}
                <div className="col-span-3">
                  <div className="flex items-center space-x-4">
                    <motion.div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md text-white ${
                        task.tipo === 'masivo'
                          ? (isDark
                              ? `bg-gradient-to-br from-cyan-500 to-purple-600 ${CEMEX_PROFESSIONAL.colors.neon.cyan}`
                              : 'bg-slate-700')
                          : (isDark
                              ? `bg-gradient-to-br from-blue-500 to-indigo-600 ${CEMEX_PROFESSIONAL.colors.neon.purple}`
                              : 'bg-blue-600')
                      }`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="[&>svg]:w-6 [&>svg]:h-6">
                        {task.tipo === 'masivo' ? <CemexIcons.Bulk /> : <CemexIcons.Single />}
                      </div>
                    </motion.div>
                    <div>
                      <p className={`font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                        {task.tipo === 'masivo' ? 'Masiva' : 'Individual'}
                      </p>
                      <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {formatDateTime(task.fecha_creacion)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Parámetros */}
                <div className="col-span-4">
                  {task.tipo === 'masivo' ? (
                    <div className="space-y-1">
                      {task.parametros.cliente_id && (
                        <p className={`text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          Cliente: {task.parametros.cliente_id}
                        </p>
                      )}
                      <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {task.parametros.fecha_inicio} - {task.parametros.fecha_final}
                      </p>
                      <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                        {formatNumber(task.total_registros)} registros
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {task.parametros.cufe && (
                        <p className={`text-sm font-mono break-all ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          CUFE: {task.parametros.cufe}
                        </p>
                      )}
                      {task.parametros.numero_documento && (
                        <p className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          Doc: {task.parametros.numero_documento}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Estado */}
                <div className="col-span-2">
                  <motion.span
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold
                      ${task.estado === 'completado'
                        ? (isDark ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-emerald-100 text-emerald-700 border border-emerald-200')
                        : task.estado === 'procesando'
                          ? (isDark ? 'bg-blue-900/40 text-blue-400 border border-blue-500/30'
                                    : 'bg-blue-100 text-blue-700 border border-blue-200')
                          : task.estado === 'error'
                            ? (isDark ? 'bg-red-900/40 text-red-400 border border-red-500/30'
                                      : 'bg-red-100 text-red-700 border border-red-200')
                            : (isDark ? 'bg-yellow-900/40 text-yellow-400 border border-yellow-500/30'
                                      : 'bg-yellow-100 text-yellow-700 border border-yellow-200')
                      }`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`w-2 h-2 rounded-full ${
                      task.estado === 'completado' ? 'bg-emerald-500'
                        : task.estado === 'procesando' ? 'bg-blue-500'
                        : task.estado === 'error' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                    {task.estado}
                  </motion.span>
                </div>

                {/* Progreso */}
                <div className="col-span-2">
                  {['procesando', 'en_cola', 'validando'].includes(task.estado) ? (
                    <div className="space-y-2">
                      <div className={`flex justify-between text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        <span>{task.progreso}%</span>
                        <span>{formatNumber(task.registros_procesados)}/{formatNumber(task.total_registros)}</span>
                      </div>
                      <div className={`${isDark ? 'bg-slate-700' : 'bg-slate-200'} w-full rounded-full h-2`}>
                        <motion.div
                          className={`h-2 rounded-full ${isDark ? `bg-gradient-to-r from-cyan-500 to-purple-600 ${CEMEX_PROFESSIONAL.colors.neon.cyan}` : 'bg-slate-700'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${task.progreso}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ) : task.estado === 'completado' ? (
                    <div className="text-sm space-y-1">
                      <p className={`font-semibold flex items-center gap-2 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        <CemexIcons.Check />
                        {formatNumber(task.registros_exitosos)}
                      </p>
                      {task.registros_fallidos > 0 && (
                        <p className={`font-medium flex items-center gap-2 ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                          <CemexIcons.Warning />
                          {formatNumber(task.registros_fallidos)}
                        </p>
                      )}
                    </div>
                  ) : (
                    <span className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>N/A</span>
                  )}
                </div>

                {/* Acciones */}
                <div className="col-span-1">
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      disabled={task.estado !== 'completado'}
                      onClick={() => handleDownload(task)}
                      className={`p-2 rounded-lg shadow-md transition-all ${
                        task.estado === 'completado'
                          ? (isDark
                              ? `bg-emerald-900/60 text-emerald-400 hover:bg-emerald-800/60 ${CEMEX_PROFESSIONAL.colors.neon.cyan}`
                              : 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200')
                          : (isDark
                              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                              : 'bg-slate-200 text-slate-400 cursor-not-allowed')
                      }`}
                    >
                      <CemexIcons.Download />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      disabled={['validando','en_cola','procesando'].includes(task.estado)}
                      onClick={() => void handleDelete(task)}
                      className={`p-2 rounded-lg shadow-md transition-all ${
                        !['validando','en_cola','procesando'].includes(task.estado)
                          ? (isDark
                              ? `bg-red-900/60 text-red-400 hover:bg-red-800/60 ${CEMEX_PROFESSIONAL.colors.neon.pink}`
                              : 'bg-red-100 text-red-600 hover:bg-red-200')
                          : (isDark
                              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                              : 'bg-slate-200 text-slate-400 cursor-not-allowed')
                      }`}
                    >
                      <CemexIcons.Delete />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
