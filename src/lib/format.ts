// lib/format.ts
export const formatDateTime = (iso: string) =>
new Intl.DateTimeFormat('es-MX', {
    month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit',
  }).format(new Date(iso))

export const formatNumber = (num: number) =>
  new Intl.NumberFormat('es-MX').format(num)
