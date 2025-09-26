// lib/normalizeTask.ts
export type DownloadTask = {
id: string
tipo: 'masivo' | 'individual'
parametros: {
cliente_id?: string
fecha_inicio?: string
fecha_final?: string
cufe?: string
numero_documento?: string
}
estado: 'validando' | 'en_cola' | 'procesando' | 'completado' | 'error'
progreso: number
total_registros: number
registros_procesados: number
registros_exitosos: number
registros_fallidos: number
url_descarga?: string
mensaje_error?: string
fecha_creacion: string
tiempo_estimado?: number
}

type RawTask = Record<string, any>

export function normalizeTask(raw: RawTask): DownloadTask {
  const estado: DownloadTask['estado'] = raw.estado ?? raw.status ?? 'validando'
  const tipo: DownloadTask['tipo'] = raw.tipo ?? raw.task_type ?? 'individual'
  const params = raw.parametros ?? raw.parameters ?? {}

  const normalizedParams = {
    cliente_id: params.cliente_id ?? params.CustomerId ?? params.cliente ?? undefined,
    fecha_inicio: params.fecha_inicio ?? params.startDate ?? params.fechaInicio ?? undefined,
    fecha_final: params.fecha_final ?? params.endDate ?? params.fechaFin ?? undefined,
    cufe: params.cufe ?? params.search_param ?? undefined,
    numero_documento: params.numero_documento ?? params.documento ?? undefined,
  }

  return {
    id: String(raw.id ?? raw.task_id ?? Date.now()),
    tipo,
    parametros: normalizedParams,
    estado,
    progreso: Number(raw.progreso ?? raw.progress ?? 0),
    total_registros: Number(raw.total_registros ?? raw.total_records ?? 0),
    registros_procesados: Number(raw.registros_procesados ?? raw.processed_records ?? 0),
    registros_exitosos: Number(raw.registros_exitosos ?? raw.success_records ?? 0),
    registros_fallidos: Number(raw.registros_fallidos ?? raw.failed_records ?? 0),
    url_descarga: raw.url_descarga ?? raw.download_url ?? undefined,
    mensaje_error: raw.mensaje_error ?? raw.error_message ?? undefined,
    fecha_creacion: raw.fecha_creacion ?? raw.created_at ?? new Date().toISOString(),
    tiempo_estimado: raw.tiempo_estimado ?? raw.estimated_time_minutes ?? undefined,
  }
}
