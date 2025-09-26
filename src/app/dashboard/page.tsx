'use client'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import CemexDashboardContent from '@/components/dashboard/CemexDashboardContent'

export default function Page() {
  return (
    <ProtectedRoute>
      <CemexDashboardContent />
    </ProtectedRoute>
  )
}
