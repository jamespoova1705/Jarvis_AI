import { motion } from 'motion/react';

export function HoloDisplay() {
  return (
    <div className="relative h-32 bg-gray-900/30 border border-cyan-400/30 rounded overflow-hidden flex items-center justify-center">
      {/* Holographic platform */}
      <motion.div
        className="relative w-32 h-20"
        animate={{ rotateX: [0, 5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        {/* Grid lines */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`h-${i}`}
            className="absolute w-full h-px bg-cyan-400/20"
            style={{ top: `${i * 14}%` }}
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`v-${i}`}
            className="absolute w-px h-full bg-cyan-400/20"
            style={{ left: `${i * 20}%` }}
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
        
        {/* Center hologram */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-12 h-12 -translate-x-1/2 -translate-y-1/2"
          animate={{
            rotateY: [0, 360],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-full h-full border-2 border-cyan-400 rounded-full"
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.6)' }}
          />
        </motion.div>
      </motion.div>
      
      {/* Scan line */}
      <motion.div
        className="absolute left-0 w-full h-px bg-cyan-400"
        style={{ boxShadow: '0 0 10px rgba(34, 211, 238, 0.8)' }}
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
