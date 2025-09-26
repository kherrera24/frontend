// src/components/dashboard/MainContent/sections/Overview.tsx
'use client'

import { motion } from 'framer-motion'
import { CemexButton } from '@/components/ui/CemexButton'
import { CEMEX_PROFESSIONAL } from '@/constants/cemexProfessional'
import { CemexIcons } from '@/constants/icons'            // ← único origen de iconos
import { formatNumber, formatDateTime } from '@/lib/format'
import type { ActiveSection } from '../MainContent'
import type { DownloadTask } from '@/lib/normalizeTask'

// Definimos Stats localmente para evitar dependencia circular
type Stats = {
  total: number
  completed: number
  processing: number
  failed: number
  monthly_records: number
}

type Props = {
  isDark: boolean
  stats: Stats
  tasks: DownloadTask[]
  setActiveSection: (s: ActiveSection) => void
  loadTasks: () => Promise<void> // debe ser promesa
}

export default function Overview({ isDark, stats, tasks, setActiveSection, loadTasks }: Props) {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className={`text-4xl font-black tracking-tight mb-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
            Panel Principal
          </h2>
          <p className={`text-lg font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Centro de control de operaciones
          </p>
        </div>
        <CemexButton
          size="lg"
          onClick={() => void loadTasks()}
          isDark={isDark}
          variant={isDark ? 'neon' : 'primary'}
        >
          <CemexIcons.Refresh />
          Actualizar
        </CemexButton>
      </motion.div>

      {/* Métricas */}
      <div className="grid grid-cols-4 gap-6">
        {[
          {
            label: 'Total',
            value: stats.total,
            icon: CemexIcons.Activity,
            bgColor: isDark ? 'bg-slate-800/60' : 'bg-slate-50',
            iconColor: isDark ? 'text-slate-300' : 'text-slate-600',
            borderColor: isDark ? 'border-slate-700/50' : 'border-slate-200',
            neonEffect: isDark ? CEMEX_PROFESSIONAL.colors.neon.purple : '',
          },
          {
            label: 'Completadas',
            value: stats.completed,
            icon: CemexIcons.Check,
            bgColor: isDark ? 'bg-emerald-900/30' : 'bg-emerald-50',
            iconColor: isDark ? 'text-emerald-400' : 'text-emerald-600',
            borderColor: isDark ? 'border-emerald-500/30' : 'border-emerald-200',
            neonEffect: isDark ? CEMEX_PROFESSIONAL.colors.neon.cyan : '',
          },
          {
            label: 'Procesando',
            value: stats.processing,
            icon: CemexIcons.Activity,
            bgColor: isDark ? 'bg-blue-900/30' : 'bg-blue-50',
            iconColor: isDark ? 'text-blue-400' : 'text-blue-600',
            borderColor: isDark ? 'border-blue-500/30' : 'border-blue-200',
            neonEffect: isDark ? CEMEX_PROFESSIONAL.colors.neon.cyan : '',
          },
          {
            label: 'Registros',
            value: stats.monthly_records,
            icon: CemexIcons.TrendUp,
            bgColor: isDark ? 'bg-purple-900/30' : 'bg-purple-50',
            iconColor: isDark ? 'text-purple-400' : 'text-purple-600',
            borderColor: isDark ? 'border-purple-500/30' : 'border-purple-200',
            neonEffect: isDark ? CEMEX_PROFESSIONAL.colors.neon.purple : '',
          },
        ].map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
            whileHover={{ y: -4, scale: 1.02 }}
            className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl ${metric.bgColor} ${metric.borderColor} ${metric.neonEffect}`}
          >
            <div className="flex items-start justify-between mb-4">
              <motion.div
                className={`p-3 rounded-xl shadow-md transition-all duration-300 ${metric.bgColor} ${metric.iconColor}`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <metric.icon />
              </motion.div>
              <div className="text-right">
                <p className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {metric.label}
                </p>
              </div>
            </div>
            <motion.p
              className={`text-3xl font-black ${isDark ? 'text-slate-100' : 'text-slate-800'}`}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 + 0.3, duration: 0.5, type: 'spring' }}
            >
              {formatNumber(metric.value)}
            </motion.p>
            <div className="flex items-center gap-2 mt-2">
              <div className={`w-2 h-2 rounded-full ${metric.iconColor.replace('text-', 'bg-')}`} />
              <span className="text-sm font-medium text-slate-500">Activo</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Acciones rápidas */}
      <div className="grid grid-cols-3 gap-6">
        {[
          {
            title: 'Descarga Masiva',
            desc: 'Procesamiento empresarial de múltiples documentos',
            action: () => setActiveSection('bulk'),
            icon: CemexIcons.Bulk,
          },
          {
            title: 'Búsqueda Individual',
            desc: 'Localización rápida de documentos específicos',
            action: () => setActiveSection('single'),
            icon: CemexIcons.Single,
          },
          {
            title: 'Historial Completo',
            desc: 'Gestión y análisis de todas las operaciones',
            action: () => setActiveSection('history'),
            icon: CemexIcons.History,
          },
        ].map((action, i) => (
          <motion.button
            key={action.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
            whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2, ease: 'easeOut' } }}
            whileTap={{ scale: 0.98 }}
            onClick={action.action}
            className={`p-8 rounded-2xl text-left shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden ${
              isDark
                ? `bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 ${CEMEX_PROFESSIONAL.colors.neon.purple}`
                : 'bg-white/60 backdrop-blur-sm border-slate-200'
            }`}
          >
            <div className="flex items-start gap-4 mb-4">
              <motion.div
                className={`p-4 rounded-xl shadow-md transition-all duration-300 ${
                  isDark ? 'bg-slate-700 text-cyan-400' : 'bg-slate-100 text-slate-700'
                }`}
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <action.icon />
              </motion.div>
              <div className="flex-1">
                <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                  {action.title}
                </h3>
                <p className={`text-sm leading-relaxed font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {action.desc}
                </p>
              </div>
            </div>
            <div className="flex items-center text-sm font-medium text-slate-500">
              <span>Acceder</span>
              <motion.svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </motion.svg>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Resumen de actividad */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className={`rounded-2xl p-8 border shadow-lg ${
          isDark
            ? `bg-slate-800/60 backdrop-blur-sm border-slate-700/50 ${CEMEX_PROFESSIONAL.colors.neon.cyan}`
            : 'bg-white/60 backdrop-blur-sm border-slate-200'
        }`}
      >
        <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>Resumen de Actividad</h3>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Operaciones Recientes</p>
            <div className="space-y-3">
              {tasks.slice(0, 3).map((task) => (
                <div key={task.id} className={`flex items-center gap-3 p-3 rounded-lg ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                  <div
                    className={`w-3 h-3 rounded-full ${
                      task.estado === 'completado'
                        ? 'bg-emerald-500'
                        : task.estado === 'procesando'
                        ? 'bg-blue-500'
                        : task.estado === 'error'
                        ? 'bg-red-500'
                        : 'bg-yellow-500'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                      {task.tipo === 'masivo' ? 'Descarga Masiva' : 'Búsqueda Individual'}
                    </p>
                    <p className="text-xs text-slate-500">{formatDateTime(task.fecha_creacion)}</p>
                  </div>
                </div>
              ))}
              {tasks.length === 0 && <p className="text-sm italic text-slate-500">No hay operaciones recientes</p>}
            </div>
          </div>

          <div>
            <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Estadísticas del Sistema</p>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Tasa de Éxito</span>
                <span className={`text-sm font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>En Proceso</span>
                <span className={`text-sm font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{stats.processing}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Total Registros</span>
                <span className={`text-sm font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{formatNumber(stats.monthly_records)}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
