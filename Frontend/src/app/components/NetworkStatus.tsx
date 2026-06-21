import { motion } from 'motion/react';
import { Shield } from 'lucide-react';

interface NetworkStatusProps {
  online?: boolean;
}

export function NetworkStatus({ online = false }: NetworkStatusProps) {
  return (
    <div className="space-y-4">
      {/* World Map Visualization */}
      <div className="relative h-32 bg-gray-900/50 border border-cyan-400/30 rounded overflow-hidden">
        <svg viewBox="0 0 400 160" className="w-full h-full">
          {/* Simplified world map outline */}
          <motion.path
            d="M 50 80 Q 100 60, 150 80 T 250 80 T 350 80"
            stroke="rgba(34, 211, 238, 0.3)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
          {/* Connection nodes */}
          {[
            { x: 80, y: 70 },
            { x: 150, y: 60 },
            { x: 220, y: 85 },
            { x: 300, y: 75 },
          ].map((node, i) => (
            <motion.circle
              key={i}
              cx={node.x}
              cy={node.y}
              r="3"
              fill="#22d3ee"
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </svg>
        
        {/* Scanning effect */}
        <motion.div
          className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
          animate={{ x: [0, 400] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>
      
      {/* Network Status Items */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-cyan-400/70 tracking-wider font-mono">GLOBAL NETWORK</span>
          <span className={`font-mono ${online ? 'text-green-400' : 'text-red-400'}`}>
            {online ? 'CONNECTED' : 'OFFLINE'}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-cyan-400/70 tracking-wider font-mono">SECURE CHANNELS</span>
          <span className="text-green-400 font-mono">ENCRYPTED</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-cyan-400/70 tracking-wider font-mono">FIREWALL</span>
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-green-400" />
            <span className="text-green-400 font-mono">ACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
