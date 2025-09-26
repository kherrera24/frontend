// 📁 src/components/LoginForm.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const { login, isLoading } = useAuth();
  const router = useRouter();

  const validateForm = () => {
    const newErrors: typeof errors = {};
    const emailValue = email.trim().toLowerCase();

    if (!emailValue) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(emailValue)) {
      newErrors.email = 'El email no es válido';
    }

    if (!password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setErrors({});
    const success = await login({ email, password }); // contrato original intacto
    if (success) {
      router.push('/dashboard');
    } else {
      setErrors({ general: 'Credenciales inválidas. Intenta de nuevo.' });
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="space-y-6"
      noValidate
    >
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        placeholder="tu@email.com"
        autoComplete="email"
        inputMode="email"
        maxLength={254}
        spellCheck={false}
      />

      <Input
        label="Contraseña"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        placeholder="••••••••"
        autoComplete="current-password"
        maxLength={128}
      />

      {errors.general && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-md border border-red-300 bg-red-50 p-3"
          role="alert"
        >
          <p className="text-center text-sm text-red-700">{errors.general}</p>
        </motion.div>
      )}

      <Button type="submit" isLoading={isLoading} disabled={isLoading} className="w-full">
        Iniciar sesión
      </Button>
    </motion.form>
  );
}
