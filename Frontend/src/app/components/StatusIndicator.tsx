import { motion } from 'motion/react';

interface StatusIndicatorProps {
  label: string;
  value: string;
  status?: 'active' | 'complete' | 'none';
}

export function StatusIndicator({ label, value, status = 'active' }: StatusIndicatorProps) {
  const statusColor = {
    active: 'text-cyan-400',
    complete: 'text-green-400',
    none: 'text-gray-400',
  }[status];

  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-cyan-400/70 tracking-wider font-mono">{label}</span>
      <div className="flex items-center gap-2">
        {status === 'active' && (
          <motion.div
            className="w-2 h-2 rounded-full bg-cyan-400"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ boxShadow: '0 0 8px rgba(34, 211, 238, 0.8)' }}
          />
        )}
        <span className={`font-mono ${statusColor}`}>{value}</span>
      </div>
    </div>
  );
}
