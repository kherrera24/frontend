// 📁 src/components/ui/Button.tsx
'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

// Usa *todo* el tipo del motion.button
type MotionButtonProps = React.ComponentProps<typeof motion.button>;
type Variant = 'primary' | 'secondary';

export interface ButtonProps extends MotionButtonProps {
  variant?: Variant;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      type = 'button',
      variant = 'primary',
      disabled,
      isLoading = false,
      ...rest // ← aquí entran title, onClick, whileHover, etc.
    },
    ref
  ) => {
    const isDisabled = Boolean(disabled) || isLoading;

    const baseClasses =
      'w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ' +
      'focus:outline-none focus:ring-2 focus:ring-offset-2 ' +
      'disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClasses: Record<Variant, string> = {
      primary: 'bg-primary-600 hover:bg-primary-700 text-white focus:ring-primary-500',
      secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-gray-500'
    };

    // Animaciones solo si no está deshabilitado
    const motionHover = !isDisabled ? { scale: 1.02 } : undefined;
    const motionTap = !isDisabled ? { scale: 0.98 } : undefined;

    return (
      <motion.button
        ref={ref}
        type={type as MotionButtonProps['type']} // silencia posibles quejas de TS
        disabled={isDisabled}
        className={[
          baseClasses,
          variantClasses[variant],
          isDisabled ? 'opacity-50 cursor-not-allowed' : '',
          className || ''
        ].join(' ')}
        whileHover={motionHover}
        whileTap={motionTap}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        aria-busy={isLoading || undefined}
        {...rest}
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
            Cargando...
          </div>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
