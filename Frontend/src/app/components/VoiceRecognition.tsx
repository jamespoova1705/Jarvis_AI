import { motion } from 'motion/react';

export function VoiceRecognition() {
  const bars = 40;
  
  return (
    <div className="h-24 flex items-center justify-center gap-1 bg-gray-900/30 border border-cyan-400/30 rounded px-4">
      {[...Array(bars)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-cyan-400 rounded-full"
          animate={{
            height: [
              Math.random() * 40 + 20,
              Math.random() * 60 + 30,
              Math.random() * 40 + 20,
            ],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.02,
            ease: "easeInOut",
          }}
          style={{
            boxShadow: '0 0 8px rgba(34, 211, 238, 0.6)',
          }}
        />
      ))}
    </div>
  );
}
