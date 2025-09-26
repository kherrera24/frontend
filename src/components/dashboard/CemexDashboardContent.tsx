/*src/components/dashboard/CemexDashboardContent.tsx*/

'use client'

import React, { useEffect, useMemo, useState, useCallback, useRef } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Sidebar from './Sidebar'
import MainContent from './MainContent/MainContent'
import { api, type ApiEnvelope } from '@/lib/api'
import { formatNumber } from '@/lib/format'
import { normalizeTask, type DownloadTask } from '@/lib/normalizeTask'
import { useThemeTransition } from '@/hooks/useThemeTransition'
import type { ActiveSection, BulkForm, SingleForm, Stats, Company } from './MainContent/MainContent'

const baseMotionConfig = { transition: { type: 'tween', ease: 'easeOut', duration: 0.2 } }

export default function CemexDashboardContent() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const { isDark, isTransitioning, handleToggleDarkMode } = useThemeTransition()
  const [activeSection, setActiveSection] = useState<ActiveSection>('overview')
  const [tasks, setTasks] = useState<DownloadTask[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  // Companies (incluye code)
  const [companies, setCompanies] = useState<Company[]>([])

  // Notificaciones
  const notifTimer = useRef<number | undefined>(undefined)
  const showNotification = useCallback((type: 'success' | 'error', message: string) => {
    setNotification({ type, message })
    if (notifTimer.current) window.clearTimeout(notifTimer.current)
    notifTimer.current = window.setTimeout(() => setNotification(null), 4000)
  }, [])
  useEffect(() => () => { if (notifTimer.current) window.clearTimeout(notifTimer.current) }, [])

  // Cargar compañías
  useEffect(() => {
    ;(async () => {
      try {
        const resp = await api<ApiEnvelope<Company[]> | Company[]>('/api/facturas/companies')
        const list: Company[] = Array.isArray(resp) ? resp : (Array.isArray(resp.data) ? resp.data! : [])
        setCompanies(list)
      } catch (err: any) {
        showNotification('error', err?.message || 'No se pudieron cargar las compañías')
      }
    })()
  }, [showNotification])

  // Formularios
  const [bulkForm, setBulkForm] = useState<BulkForm>({
    companyId: '',
    code: '',
    cliente_id: '',
    fecha_inicio: '',
    fecha_final: '',
  })

  const [singleForm, setSingleForm] = useState<SingleForm>({
    companyId: '',
    code: '',
    cufe: '',
    numero_documento: '',
    search_type: 'cufe',
  })

  // Stats
  const stats: Stats = useMemo(() => {
    const completed = tasks.filter(t => t.estado === 'completado').length
    const processing = tasks.filter(t => ['validando','en_cola','procesando'].includes(t.estado)).length
    const failed = tasks.filter(t => t.estado === 'error').length
    const monthly_records = tasks.reduce((acc, t) => acc + (t.registros_exitosos || 0), 0)
    return { total: tasks.length, completed, processing, failed, monthly_records }
  }, [tasks])

  const hasActiveTasks = useMemo(
    () => tasks.some(t => ['validando','en_cola','procesando'].includes(t.estado)),
    [tasks]
  )

  // Carga/refresh de tareas
  const loadTasks = useCallback(async (): Promise<void> => {
    try {
      const res = await api<ApiEnvelope<any[]>>('/api/facturas/mis-descargas')
      const items = Array.isArray(res.data) ? res.data : []
      setTasks(items.map(normalizeTask))
    } catch (error: any) {
      showNotification('error', error.message || 'Error cargando tareas')
    }
  }, [showNotification])

  useEffect(() => { void loadTasks() }, [loadTasks])

  useEffect(() => {
    if (!hasActiveTasks) return
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') void loadTasks()
    }, 5000)
    return () => clearInterval(interval)
  }, [hasActiveTasks, loadTasks])

  // Helper fechas para API
  const formatDateForAPI = (dateString: string, isEndDate = false): string => {
    const d = new Date(dateString)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const time = isEndDate ? '23:59:59' : '00:00:00'
    return `${year}-${month}-${day} ${time}`
  }

  // Validaciones
  const validateBulkForm = useCallback((): boolean => {
    if (!bulkForm.companyId) { showNotification('error', 'Selecciona la compañía'); return false }
    if (!bulkForm.code) { showNotification('error', 'Selecciona el código emisor'); return false }
    if (!bulkForm.fecha_inicio || !bulkForm.fecha_final) {
      showNotification('error', 'Las fechas inicial y final son obligatorias'); return false
    }

    const start = new Date(bulkForm.fecha_inicio); start.setHours(0,0,0,0)
    const end   = new Date(bulkForm.fecha_final);  end.setHours(23,59,59,999)
    if (start > end) { showNotification('error', 'La fecha final debe ser igual o posterior a la inicial'); return false }

    const startOnly = new Date(bulkForm.fecha_inicio)
    const endOnly   = new Date(bulkForm.fecha_final)
    const diffDays  = Math.ceil((endOnly.getTime() - startOnly.getTime()) / (1000*60*60*24))
    if (diffDays > 90) { showNotification('error', 'El rango máximo permitido es de 90 días'); return false }

    return true
  }, [bulkForm, showNotification])

  const validateSingleForm = useCallback((): boolean => {
    if (singleForm.search_type === 'cufe') {
      if (!singleForm.cufe?.trim() || singleForm.cufe.length < 10) {
        showNotification('error', 'CUFE debe tener al menos 10 caracteres'); return false
      }
      if (!singleForm.code && !singleForm.companyId) {
        showNotification('error', 'Selecciona código o compañía'); return false
      }
    } else {
      if (!singleForm.numero_documento?.trim() || singleForm.numero_documento.length < 5) {
        showNotification('error', 'Número de documento debe tener al menos 5 caracteres'); return false
      }
      if (!singleForm.companyId && !singleForm.code) {
        showNotification('error', 'Selecciona compañía o código'); return false
      }
    }
    return true
  }, [singleForm, showNotification])

  // Resuelve par (companyId, companyCode) desde cualquiera de los dos
  const resolvePair = (fromId?: string, fromCode?: string) => {
    if (fromId && fromCode) return { companyId: fromId, companyCode: fromCode }
    if (fromId) {
      const m = companies.find(c => c.companyId === fromId)
      return { companyId: fromId, companyCode: m?.code || '' }
    }
    if (fromCode) {
      const m = companies.find(c => c.code === fromCode)
      return { companyId: m?.companyId || '', companyCode: fromCode }
    }
    return { companyId: '', companyCode: '' }
  }

  // Handlers
  const handleLogout = useCallback(() => {
    logout()
    router.push('/login')
  }, [logout, router])

  // Enviar masivo (incluye companyId y companyCode)
   const handleBulkSubmit = useCallback(async (e: React.FormEvent): Promise<void> => {
      e.preventDefault()
      if (!validateBulkForm()) return

      setIsProcessing(true)
      try {
        // 1) Resolver par con cualquiera de los dos (id o code)
        const pair = resolvePair(bulkForm.companyId, bulkForm.code)

        // 2) Construir payload SIEMPRE con ambas claves
        const requestData = {
          companyId: pair.companyId,                // <- SIEMPRE
          companyCode: pair.companyCode,            // <- SIEMPRE
          cliente_id: bulkForm.cliente_id || undefined,
          fecha_inicio: formatDateForAPI(bulkForm.fecha_inicio, false), // 00:00:00
          fecha_final:  formatDateForAPI(bulkForm.fecha_final,  true),  // 23:59:59
        }

        // 3) VALIDAR en backend (asegura header JSON)
        const validation = await api<ApiEnvelope<{ total_registros: number }>>(
          '/api/facturas/validar-descarga',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },  // <-- IMPORTANTE
            body: JSON.stringify(requestData),
          }
        )

        const totalRecords = validation.data?.total_registros ?? 0
        if (totalRecords > 5000) {
          showNotification('error', `Se encontraron ${formatNumber(totalRecords)} registros. Máximo: 5,000`)
          return
        }

        // 4) CREAR tarea masiva con el mismo payload (incluye ambos)
        const response = await api<ApiEnvelope<any>>(
          '/api/facturas/descargar-masivo',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },  // <-- IMPORTANTE
            body: JSON.stringify(requestData),
          }
        )

        if (response.success && response.data) {
          setTasks(prev => [normalizeTask(response.data), ...prev])
          setBulkForm({ companyId: '', code: '', cliente_id: '', fecha_inicio: '', fecha_final: '' })
          setActiveSection('history')
          showNotification('success', `Descarga masiva iniciada con ${formatNumber(totalRecords)} registros`)
        }
      } catch (error: any) {
        showNotification('error', error.message || 'Error al iniciar descarga masiva')
      } finally {
        setIsProcessing(false)
      }
    }, [validateBulkForm, bulkForm, showNotification])


  // Enviar individual (incluye companyId y companyCode si existen)
  const handleSingleSubmit = useCallback(async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    if (!validateSingleForm()) return

    setIsProcessing(true)
    try {
      const searchParam = singleForm.search_type === 'cufe'
        ? singleForm.cufe.trim()
        : singleForm.numero_documento.trim()

      const pair = resolvePair(singleForm.companyId, singleForm.code)

      const q = new URLSearchParams()
      q.set('tipo', singleForm.search_type)
      if (pair.companyId)   q.set('companyId', pair.companyId)
      if (pair.companyCode) q.set('companyCode', pair.companyCode)

      const response = await api<ApiEnvelope<{ pdf_url?: string; pdf_base64?: string; pdf_name?: string }>>(
        `/api/facturas/descargar/${encodeURIComponent(searchParam)}?${q.toString()}`
      )

      if (!response.success || !response.data) {
        showNotification('error', response.message || 'Factura no encontrada')
        return
      }

      if (response.data.pdf_url) {
        window.open(response.data.pdf_url, '_blank', 'noopener,noreferrer')
      } else if (response.data.pdf_base64) {
        // ✅ FIX: crear <a>, hacer click, remover y revocar URL
        const bin = atob(response.data.pdf_base64)
        const bytes = new Uint8Array(bin.length)
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
        const blob = new Blob([bytes], { type: 'application/pdf' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `${response.data.pdf_name || 'factura'}.pdf`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
      }

      setSingleForm({ companyId: '', code: '', cufe: '', numero_documento: '', search_type: 'cufe' })
      showNotification('success', 'Factura descargada exitosamente')
      void loadTasks()
      setActiveSection('history')
    } catch (error: any) {
      showNotification('error', error.message || 'Error al descargar factura')
    } finally {
      setIsProcessing(false)
    }
  }, [validateSingleForm, singleForm, showNotification, loadTasks])

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-50">
        <MotionConfig {...baseMotionConfig}>
          <div className="text-center">
            <div className="w-20 h-20 rounded-2xl mb-8 mx-auto bg-slate-700 flex items-center justify-center shadow-xl">
              <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Portal CEMEX</h2>
          </div>
        </MotionConfig>
      </div>
    )
  }

  return (
    <MotionConfig transition={{ type: 'tween', ease: 'easeInOut', duration: 0.35 }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={isDark ? 'theme-dark' : 'theme-light'}
          initial={{ opacity: 0, y: 6, scale: 0.995, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -6, scale: 0.995, filter: 'blur(6px)' }}
          className={`h-screen flex transition-colors duration-500 ${
            isDark
              ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100'
              : 'bg-gradient-to-br from-slate-50 via-white to-slate-50 text-slate-900'
          }`}
        >
          <Sidebar
            isDark={isDark}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            user={user}
            handleToggleDarkMode={handleToggleDarkMode}
            handleLogout={() => { logout(); router.push('/login') }}
          />

          <MainContent
            isDark={isDark}
            isTransitioning={isTransitioning}
            notification={notification}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            stats={stats}
            tasks={tasks}
            loadTasks={loadTasks}
            isProcessing={isProcessing}
            bulkForm={bulkForm}
            setBulkForm={setBulkForm}
            singleForm={singleForm}
            setSingleForm={setSingleForm}
            handleBulkSubmit={handleBulkSubmit}
            handleSingleSubmit={handleSingleSubmit}
            handleDownload={(t) => {
              if (t.url_descarga) window.open(t.url_descarga, '_blank', 'noopener,noreferrer')
              else showNotification('error', 'No hay URL de descarga disponible aún')
            }}
            handleDelete={async (t) => {
              if (!confirm('¿Eliminar esta descarga?')) return
              try {
                await api(`/api/facturas/tasks/${t.id}`, { method: 'DELETE' })
                setTasks(prev => prev.filter(x => x.id !== t.id))
                showNotification('success', 'Tarea eliminada')
              } catch (e: any) {
                showNotification('error', e.message || 'No se pudo eliminar la tarea')
              }
            }}
            companies={companies}
          />
        </motion.div>
      </AnimatePresence>

      {isTransitioning && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.08 }} exit={{ opacity: 0 }} className="pointer-events-none fixed inset-0 z-[60] bg-black" />
      )}
    </MotionConfig>
  )
}
