import { User, Zap, Battery, Radio, Layers, Plane, Database, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const functions = [
  { icon: User, label: 'SUIT DIAGNOSTICS' },
  { icon: Zap, label: 'WEAPONS SYSTEM' },
  { icon: Battery, label: 'ENERGY SYSTEM' },
  { icon: Radio, label: 'COMMUNICATIONS' },
  { icon: Layers, label: 'HOLO INTERFACE' },
  { icon: Plane, label: 'FLIGHT SYSTEM' },
  { icon: Database, label: 'DATABASE ACCESS' },
];

export function CoreFunctions() {
  return (
    <div className="space-y-2">
      {functions.map((func, index) => (
        <motion.button
          key={func.label}
          className="w-full flex items-center gap-3 px-3 py-2.5 bg-gray-900/30 border border-cyan-400/20 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all group rounded"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <func.icon className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-cyan-400/80 tracking-wider flex-1 text-left font-mono">
            {func.label}
          </span>
          <ChevronRight className="w-3 h-3 text-cyan-400/50 group-hover:text-cyan-400 transition-colors" />
        </motion.button>
      ))}
    </div>
  );
}
