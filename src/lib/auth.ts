export interface User {
    id: string;
email: string;
name: string;
}

export interface LoginCredentials {
email: string;
password: string;
}

export interface AuthResponse {
access_token: string;
user: User;
}

export interface AuthContextType {
user: User | null;
token: string | null;
login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
  refreshToken: () => Promise<boolean>;
  isLoading: boolean;
}