import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function CircularVisualization() {
  const [rotation, setRotation] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-96 h-96 flex items-center justify-center">
      {/* Outer rings */}
      {[0, 1, 2, 3].map((index) => (
        <motion.div
          key={index}
          className="absolute rounded-full border border-cyan-400/30"
          style={{
            width: `${380 - index * 40}px`,
            height: `${380 - index * 40}px`,
            boxShadow: '0 0 20px rgba(34, 211, 238, 0.3)',
          }}
          animate={{
            rotate: rotation * (index % 2 === 0 ? 1 : -1),
          }}
          transition={{ duration: 0, ease: "linear" }}
        >
          {/* Decorative segments */}
          <div className="absolute top-0 left-1/2 w-1 h-3 bg-cyan-400 -translate-x-1/2" />
          <div className="absolute bottom-0 left-1/2 w-1 h-3 bg-cyan-400 -translate-x-1/2" />
          <div className="absolute left-0 top-1/2 w-3 h-1 bg-cyan-400 -translate-y-1/2" />
          <div className="absolute right-0 top-1/2 w-3 h-1 bg-cyan-400 -translate-y-1/2" />
        </motion.div>
      ))}
      
      {/* Inner glowing circle */}
      <motion.div
        className="absolute w-64 h-64 rounded-full border-2 border-cyan-400 flex items-center justify-center"
        style={{
          boxShadow: '0 0 40px rgba(34, 211, 238, 0.6), inset 0 0 40px rgba(34, 211, 238, 0.2)',
        }}
        animate={{
          scale: [1, 1.02, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="text-center">
          <motion.div
            className="text-4xl font-bold text-cyan-400 tracking-widest mb-2"
            style={{ fontFamily: 'monospace' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            J.A.R.V.I.S.
          </motion.div>
          <motion.div
            className="text-xs text-cyan-400/70 tracking-wider"
            style={{ fontFamily: 'monospace' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            SYSTEM ONLINE
          </motion.div>
        </div>
      </motion.div>
      
      {/* Particle effects */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          style={{
            left: '50%',
            top: '50%',
          }}
          animate={{
            x: [0, Math.cos((i * Math.PI * 2) / 8) * 180],
            y: [0, Math.sin((i * Math.PI * 2) / 8) * 180],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
