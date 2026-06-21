import { motion } from 'motion/react';

export function BarChart() {
  const bars = [65, 85, 75, 90, 70, 95, 88, 92, 78];
  
  return (
    <div className="h-16 flex items-end justify-between gap-1">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="flex-1 bg-cyan-400 rounded-t"
          initial={{ height: 0 }}
          animate={{ height: `${height}%` }}
          transition={{ duration: 0.8, delay: i * 0.1 }}
          style={{ boxShadow: '0 0 8px rgba(34, 211, 238, 0.4)' }}
        />
      ))}
    </div>
  );
}
