'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { LoginForm } from '@/components/LoginForm'
import { motion } from 'framer-motion'

/**
 * CEMEX Panamá — Portal de Login Premium
 * - Diseño inspirado en los colores del logo CEMEX
 * - Rojo vibrante y azul corporativo
 * - Animaciones fluidas y microinteracciones
 * - Optimizado para máximo engagement visual
 * - Sin opción de recuperar contraseña
 */

export default function LoginPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/dashboard')
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="relative h-16 w-16">
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-gray-200"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-0 rounded-full border-t-4 border-[#0033CC]"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-hidden">
      {/* Animated Background Stripes */}
      <div className="absolute inset-0 -z-10 opacity-[0.02]">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[200%] h-2 bg-gradient-to-r from-[#FF0033] to-[#0033CC]"
            style={{ 
              top: `${10 + i * 20}%`,
              transform: 'rotate(15deg)'
            }}
            animate={{ 
              x: ['-100%', '0%']
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
              delay: i * -4
            }}
          />
        ))}
      </div>

      {/* Header Premium */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <motion.div 
            className="flex items-center gap-4"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <div className="relative">
              <div className="absolute -left-3 top-1/2 w-1 h-8 bg-gradient-to-b from-[#FF0033] to-[#0033CC] rounded-full transform -translate-y-1/2 rotate-12" />
              <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-[#FF0033] to-[#0033CC] bg-clip-text text-transparent">
                CEMEX
              </h1>
            </div>
            <div className="hidden md:block h-8 w-px bg-slate-300" />
            <span className="hidden md:block text-sm font-medium text-slate-600">
              Portal Corporativo Panamá
            </span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs text-slate-500"
          >
            Desarrollado por <span className="font-semibold text-[#0033CC]">Hypernovalabs</span>
          </motion.div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-12 md:grid-cols-2">
        
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hidden md:block pr-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-5xl font-bold tracking-tight text-slate-900 leading-tight mb-6">
              Plataforma de Acceso
              <br />
              <span className="bg-gradient-to-r from-[#FF0033] to-[#0033CC] bg-clip-text text-transparent">
                CEMEX Panamá
              </span>
            </h2>
            <p className="text-xl leading-relaxed text-slate-700 mb-8">
              Accede de forma segura a herramientas y servicios corporativos.
              Interfaz moderna, optimizada para máximo rendimiento y productividad.
            </p>
          </motion.div>

          <ul className="space-y-4">
            {[
              'Autenticación robusta y segura',
              'Experiencia accesible multiplataforma', 
              'Diseño optimizado para productividad',
              'Rendimiento de clase empresarial'
            ].map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                className="flex items-center gap-4 text-slate-800"
              >
                <motion.div 
                  className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FF0033] to-[#0033CC]"
                  whileHover={{ scale: 1.5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                />
                <span className="text-lg">{item}</span>
              </motion.li>
            ))}
          </ul>

          {/* Decorative Elements */}
          <motion.div
            className="mt-12 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF0033]/10 to-[#0033CC]/10 rounded-2xl blur-xl" />
            <div className="relative bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6">
              <p className="text-sm text-slate-600 italic">
                "Tecnología que impulsa la construcción del futuro"
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* Login Card Section */}
        <motion.section
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="w-full max-w-xl justify-self-center"
        >
          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative login-card rounded-3xl border border-slate-200 bg-white/90 backdrop-blur-sm p-12 shadow-[0_32px_64px_rgba(0,0,0,0.08)] overflow-hidden"
          >
            {/* Card Header Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF0033] to-[#0033CC]" />
            
            {/* Floating Decorative Elements */}
            <div className="absolute top-6 right-6 w-20 h-20 bg-gradient-to-br from-[#FF0033]/10 to-[#0033CC]/10 rounded-full blur-xl" />
            <div className="absolute bottom-6 left-6 w-16 h-16 bg-gradient-to-tr from-[#0033CC]/10 to-[#FF0033]/10 rounded-full blur-xl" />

            <div className="relative z-10">
              <motion.div 
                className="mb-8 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <h3 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
                  Iniciar Sesión
                </h3>
                <p className="text-slate-600 text-lg">
                  Usa tus credenciales corporativas
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <LoginForm />
              </motion.div>

              <motion.p 
                className="mt-8 text-center text-sm text-slate-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                Al continuar, aceptas los{' '}
                <span className="text-[#0033CC] font-medium cursor-pointer hover:underline">
                  Términos de Uso
                </span>{' '}
                y{' '}
                <span className="text-[#0033CC] font-medium cursor-pointer hover:underline">
                  Política de Privacidad
                </span>{' '}
                de CEMEX.
              </motion.p>
            </div>
          </motion.div>
        </motion.section>
      </main>

      {/* Global Styles */}
      <style jsx global>{`
        :root { 
          --cemex-red: #FF0033; 
          --cemex-blue: #0033CC; 
          --cemex-dark-blue: #002299;
        }
        
        .login-card input, .login-card button, .login-card select {
          font-size: 16px !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .login-card input {
          background: rgba(255, 255, 255, 0.9) !important;
          border: 2px solid rgb(226 232 240 / 1) !important;
          color: rgb(15 23 42 / 1) !important;
          border-radius: 12px !important;
          padding: 14px 16px !important;
        }
        
        .login-card input:focus {
          border-color: var(--cemex-blue) !important;
          box-shadow: 0 0 0 4px rgba(0, 51, 204, 0.1), 
                      0 4px 12px rgba(0, 0, 0, 0.1) !important;
          transform: translateY(-1px) !important;
        }
        
        .login-card input::placeholder { 
          color: rgb(148 163 184 / 1) !important; 
        }
        
        .login-card button {
          background: linear-gradient(135deg, var(--cemex-blue), var(--cemex-dark-blue)) !important;
          color: white !important;
          border-radius: 12px !important;
          padding: 16px !important;
          font-weight: 600 !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
          position: relative !important;
          overflow: hidden !important;
        }
        
        .login-card button:hover { 
          transform: translateY(-2px) !important; 
          box-shadow: 0 12px 28px rgba(0, 51, 204, 0.3),
                      0 6px 12px rgba(0, 0, 0, 0.1) !important;
        }
        
        .login-card button:active { 
          transform: translateY(0) !important; 
        }
        
        .login-card button:focus-visible {
          outline: none !important;
          box-shadow: 0 0 0 4px rgba(0, 51, 204, 0.2),
                      0 12px 28px rgba(0, 51, 204, 0.3) !important;
        }

        .login-card button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s ease;
        }
        
        .login-card button:hover::before {
          left: 100%;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Performance optimizations */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Remove any forgot password links */
        a[href*="forgot" i], 
        a[href*="recuperar" i], 
        a[href*="olvide" i], 
        a[href*="olvidé" i],
        a[href*="recover" i],
        a[href*="reset" i] { 
          display: none !important; 
        }

        /* Accessibility improvements */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  )
}