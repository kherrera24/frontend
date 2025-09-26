'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

type Props = {
  title: string;
  value: string | number;
  hint?: string;
  icon?: ReactNode;
};

export function StatCard({ title, value, hint, icon }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-gray-100 p-6 shadow-sm bg-white"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
          {hint && <p className="mt-2 text-xs text-gray-400">{hint}</p>}
        </div>
        {icon && (
          <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gray-50 border border-gray-100">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
