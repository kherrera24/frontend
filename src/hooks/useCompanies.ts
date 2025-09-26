'use client'
import { useEffect, useState } from 'react'
import { api } from '@/lib/api'

export type Company = { name: string; companyId: string; code: string }


export function useCompanies(endpoint: string = '/companies') {
  const [companies, setCompanies] = useState<Company[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    ;(async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await api<Company[]>(endpoint, { signal: ctrl.signal as any })
        setCompanies(Array.isArray(data) ? data : [])
      } catch (e: any) {
        if (e?.name !== 'AbortError') setError(e?.message || 'No se pudieron cargar las compañías')
      } finally {
        setLoading(false)
      }
    })()
    return () => ctrl.abort()
  }, [endpoint])

  return { companies, loading, error }
}
