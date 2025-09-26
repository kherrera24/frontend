'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
  useCallback,
} from 'react';

type User = { id: string | null; email: string | null; name: string | null };
type LoginCredentials = { email: string; password: string };

type AuthContextType = {
  user: User | null;
  token: string | null; // tu backend usa cookie HttpOnly → lo dejamos en null
  isLoading: boolean;
  login: (c: LoginCredentials) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<boolean>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Base de API: usa proxy (same-origin) o variable pública si el backend está en otro host
const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? ''; // '' = same-origin (proxy)

// Helper de fetch con credenciales
async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    credentials: 'include', // MUY IMPORTANTE para enviar/recibir cookie HttpOnly
    cache: 'no-store',
  });
  // Nota: tu backend envuelve en { success, message, data }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    // devolvemos el cuerpo igualmente para ver mensajes de error de negocio
    throw Object.assign(new Error(json?.detail || json?.message || 'Request error'), {
      status: res.status,
      body: json,
    });
  }
  return json as T;
}

type ApiResponse<T = any> = { success: boolean; message?: string; data?: T };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token] = useState<string | null>(null); // si algún día usas token no-HttpOnly, lo guardas aquí
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Evita múltiples /refresh simultáneos
  const refreshInFlight = useRef<boolean>(false);

  // Cargar sesión al montar
  const loadSession = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await api<ApiResponse<{ user: User }>>('/api/auth/me', { method: 'GET' });
      if (res?.success && res?.data?.user) {
        setUser(res.data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const login = useCallback(async ({ email, password }: LoginCredentials): Promise<boolean> => {
    try {
      setIsLoading(true);
      const res = await api<ApiResponse<{ user: User }>>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      if (res?.success && res?.data?.user) {
        setUser(res.data.user);
        return true;
      }
      setUser(null);
      return false;
    } catch (err: any) {
      setUser(null);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      await api<ApiResponse>('/api/auth/logout', { method: 'POST' });
    } catch {
      // aunque falle el endpoint, limpiamos cliente
    } finally {
      setUser(null);
      setIsLoading(false);
    }
  }, []);

  const refreshToken = useCallback(async (): Promise<boolean> => {
    if (refreshInFlight.current) return false;
    refreshInFlight.current = true;
    try {
      const res = await api<ApiResponse<{ user?: User }>>('/api/auth/refresh', { method: 'POST' });
      if (res?.success) {
        if (res?.data?.user) setUser(res.data.user); // opcional; tu /refresh puede devolver user
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      refreshInFlight.current = false;
    }
  }, []);

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    login,
    logout,
    refreshToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  return ctx;
}
