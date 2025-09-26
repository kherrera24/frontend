// src/lib/api.ts

/** Envelope estándar de tus endpoints */
export interface ApiEnvelope<T = unknown> {
success: boolean
message?: string
data?: T
total?: number
}

/** Error tipado con status + payload */
export class ApiError extends Error {
status: number
payload?: unknown
constructor(message: string, status: number, payload?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

type ApiRequestOptions = RequestInit & {
  /** Datos para el body; si es FormData no se fuerza Content-Type */
  data?: unknown
  /** Token opcional para Authorization */
  token?: string
}

/** Utilidad URL absoluta */
const isAbsoluteUrl = (u: string) => /^https?:\/\//i.test(u)

/** Cliente genérico */
export class ApiClient {
  private baseURL: string

  constructor(baseURL: string = '/api') {
    this.baseURL = baseURL
  }

  private resolveUrl(endpoint: string): string {
    if (isAbsoluteUrl(endpoint)) return endpoint
    // Evita duplicar baseURL si ya viene incluida
    if (endpoint.startsWith(this.baseURL)) return endpoint
    // Si empieza con "/", concatena directo; si no, inserta "/"
    return endpoint.startsWith('/')
      ? `${this.baseURL}${endpoint}`
      : `${this.baseURL}/${endpoint}`
  }

  private buildHeaders(initHeaders?: HeadersInit, hasJsonBody?: boolean, isFormData?: boolean, token?: string): HeadersInit {
    const headers: Record<string, string> = {
      ...(initHeaders as Record<string, string>),
    }

    // Solo fija Content-Type si NO es FormData y NO está ya definido
    if (!isFormData && hasJsonBody && !('Content-Type' in headers)) {
      headers['Content-Type'] = 'application/json'
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    return headers
  }

  private async parseResponse(res: Response): Promise<any> {
    // 204 No Content: sin body
    if (res.status === 204) return null

    const raw = await res.text()
    if (!raw) return null

    // Intenta JSON; si falla, retorna texto
    try {
      return JSON.parse(raw)
    } catch {
      return raw
    }
  }

  async request<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
    const url = this.resolveUrl(endpoint)

    const isFormData = options.data instanceof FormData
    const hasJsonBody = options.data !== undefined && !isFormData && typeof options.data !== 'string'

    const config: RequestInit = {
      method: options.method ?? (options.data ? 'POST' : 'GET'),
      credentials: options.credentials ?? 'include',
      // Por defecto mejor evitar caches en datos de app
      cache: options.cache ?? 'no-store',
      headers: this.buildHeaders(options.headers, hasJsonBody, isFormData, options.token),
      body: (() => {
        if (options.method === 'GET' || options.method === 'HEAD') return undefined
        if (isFormData) return options.data as FormData
        if (typeof options.data === 'string') return options.data
        if (hasJsonBody) return JSON.stringify(options.data)
        return options.body
      })(),
      // Permite pasar cualquier otro flag de RequestInit
      ...options,
    }

    const res = await fetch(url, config)
    const parsed = await this.parseResponse(res)

    if (!res.ok) {
      const message =
        (parsed && (parsed.message || parsed.error)) ||
        `Error ${res.status}`
      throw new ApiError(message, res.status, parsed)
    }

    return (parsed as T) ?? ({} as T)
  }

  get<T>(endpoint: string, token?: string, init?: RequestInit) {
    return this.request<T>(endpoint, { method: 'GET', token, ...init })
  }

  post<T>(endpoint: string, data?: unknown, token?: string, init?: RequestInit) {
    return this.request<T>(endpoint, { method: 'POST', data, token, ...init })
  }

  delete<T>(endpoint: string, token?: string, init?: RequestInit) {
    return this.request<T>(endpoint, { method: 'DELETE', token, ...init })
  }
}

/**
 * Helper compatible con tu código existente.
 * Acepta una URL completa o relativa; si es relativa se recomienda que incluya "/api/...".
 */
export async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  })

  const text = await res.text()
  let body: any = null
  if (text) {
    try { body = JSON.parse(text) } catch { body = text }
  }

  if (!res.ok) {
    const msg = (body && (body.message || body.error)) || `Error ${res.status}`
    throw new ApiError(msg, res.status, body)
  }

  return (body as T) ?? ({} as T)
}

/** Singleton recomendado para usar con endpoints relativos (prefija /api) */
export const apiClient = new ApiClient('/api')
