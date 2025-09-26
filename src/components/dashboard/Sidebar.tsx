'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CemexIcons } from '@/constants/icons'

type ActiveSection = 'overview' | 'bulk' | 'single' | 'history'

type Props = {
  isDark: boolean
  activeSection: ActiveSection
  setActiveSection: (s: ActiveSection) => void
  user: any
  handleToggleDarkMode: () => void
  handleLogout: () => void
}

// Sombras “neón” usadas en tu diseño
const NEON = {
  cyan: 'shadow-[0_0_20px_rgba(8,145,178,0.3),0_0_40px_rgba(8,145,178,0.2),0_0_60px_rgba(8,145,178,0.1)]',
  purple:
    'shadow-[0_0_20px_rgba(124,58,237,0.3),0_0_40px_rgba(124,58,237,0.2),0_0_60px_rgba(124,58,237,0.1)]',
  pink: 'shadow-[0_0_20px_rgba(236,72,153,0.3),0_0_40px_rgba(236,72,153,0.2),0_0_60px_rgba(236,72,153,0.1)]',
}

// Iconos mínimos inline (idénticos a los que venías usando)
const Icons = {
  Dashboard: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25A2.25 2.25 0 018.25 10.5H6A2.25 2.25 0 013.75 8.25V6zM13.5 6A2.25 2.25 0 0115.75 3.75H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25A2.25 2.25 0 0110.5 15.75V18A2.25 2.25 0 018.25 20.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  ),
  Bulk: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  ),
  Single: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625A3.375 3.375 0 0016.125 8.25h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  ),
  History: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  User: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Logout: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
    </svg>
  ),
}

const Sidebar: React.FC<Props> = ({
  isDark,
  activeSection,
  setActiveSection,
  user,
  handleToggleDarkMode,
  handleLogout,
}) => {
  const navigation: { key: ActiveSection; label: string; icon: React.FC }[] = [
    { key: 'overview', label: 'Panel Principal', icon: Icons.Dashboard },
    { key: 'bulk', label: 'Descarga Masiva', icon: Icons.Bulk },
    { key: 'single', label: 'Búsqueda Individual', icon: Icons.Single },
    { key: 'history', label: 'Historial', icon: Icons.History },
  ]

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`w-80 flex flex-col backdrop-blur-xl border-r shadow-xl transition-all duration-500 ${
        isDark ? `bg-slate-800/80 border-slate-700/60 ${NEON.purple}` : 'bg-white/80 border-slate-200/60'
      }`}
    >
      {/* Brand */}
      <div className={`p-8 border-b ${isDark ? 'border-slate-700/60' : 'border-slate-200/60'}`}>
        <motion.div className="flex items-center gap-5" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
          <motion.div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center relative shadow-xl transition-all duration-500 ${
              isDark ? `bg-gradient-to-br from-cyan-500 to-purple-600 ${NEON.cyan}` : 'bg-slate-700'
            }`}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          >
            <span className="text-white font-black text-xl">C</span>
            <div
              className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ${
                isDark ? `bg-gradient-to-r from-pink-500 to-red-500 ${NEON.pink}` : 'bg-red-600'
              }`}
            >
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
          </motion.div>
          <div>
            <h1 className={`font-black text-2xl tracking-tight ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
              CEMEX
            </h1>
            <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Portal Corporativo</p>
          </div>
        </motion.div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-8">
        <div className="space-y-2">
          {navigation.map((item, index) => {
            const Icon = item.icon
            const active = activeSection === item.key
            return (
              <motion.button
                key={item.key}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => setActiveSection(item.key)}
                whileHover={{ x: 4, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.4, ease: 'easeOut' }}
                className={`
                  w-full flex items-center gap-4 px-4 py-4 text-left rounded-xl
                  transition-all duration-300 group relative font-semibold text-base
                  ${
                    active
                      ? isDark
                        ? `bg-gradient-to-r from-cyan-600/20 to-purple-600/20 text-cyan-300 border border-cyan-500/30 ${NEON.cyan}`
                        : 'bg-slate-700 text-white shadow-lg'
                      : isDark
                        ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/60'
                        : 'text-slate-600 hover:text-slate-700 hover:bg-slate-100/60'
                  }
                `}
              >
                {active && (
                  <motion.div
                    layoutId="professionalActiveIndicator"
                    className={`absolute left-0 top-0 bottom-0 w-1 rounded-r-full ${
                      isDark ? 'bg-gradient-to-b from-cyan-400 to-purple-500' : 'bg-red-600'
                    }`}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  />
                )}
                <motion.div
                  className={`p-2 rounded-lg ${
                    active
                      ? isDark
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'bg-white/20'
                      : isDark
                        ? 'bg-slate-700/60 group-hover:bg-slate-600/60'
                        : 'bg-slate-200/60 group-hover:bg-slate-300/60'
                  }`}
                  whileHover={{ rotate: active ? 0 : 5, scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon />
                </motion.div>
                <span>{item.label}</span>
              </motion.button>
            )
          })}
        </div>
      </nav>

      {/* User panel */}
      <div className={`p-8 border-t transition-all duration-500 ${isDark ? 'border-slate-700/60' : 'border-slate-200/60'}`}>
        <motion.div
          className={`p-6 rounded-2xl shadow-lg transition-all duration-500 ${
            isDark ? `bg-slate-700/60 border border-slate-600/30 ${NEON.purple}` : 'bg-slate-50/60'
          }`}
          whileHover={{ scale: 1.02, y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all duration-500 ${
                isDark ? `bg-gradient-to-br from-cyan-500 to-purple-600 text-white ${NEON.cyan}` : 'bg-slate-700 text-white'
              }`}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <Icons.User />
            </motion.div>
            <div className="flex-1 min-w-0">
              <p className={`font-bold truncate ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                {user?.name || user?.email}
              </p>
              <p className={`text-sm truncate ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Administrador</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleToggleDarkMode}
              className={`flex-1 px-4 py-2 rounded-xl font-semibold transition ${
                isDark
                  ? 'bg-transparent text-slate-300 border border-slate-600 hover:bg-slate-800/50'
                  : 'bg-transparent text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isDark ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
            </button>

            <button
              onClick={handleLogout}
              className={`px-4 py-2 rounded-xl font-semibold transition ${
                isDark
                  ? 'bg-transparent text-slate-300 border border-slate-600 hover:bg-slate-800/50'
                  : 'bg-transparent text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icons.Logout />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Sidebar
