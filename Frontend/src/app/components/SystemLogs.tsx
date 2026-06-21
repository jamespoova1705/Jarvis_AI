import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

const initialLogs = [
  { time: '10:28:57', message: 'FACIAL SEQUENCE COMPLETED', type: 'success' },
  { time: '10:29:59', message: 'ALL SYSTEMS OPERATIONAL', type: 'success' },
  { time: '10:30:01', message: 'NETWORK CONNECTION SECURE', type: 'success' },
  { time: '10:30:03', message: 'VOICE RECOGNITION ACTIVE', type: 'info' },
  { time: '10:30:11', message: 'READY FOR COMMAND', type: 'info' },
];

export function SystemLogs() {
  const [logs, setLogs] = useState(initialLogs);
  
  return (
    <div className="h-40 bg-gray-950/50 border border-cyan-400/30 rounded p-3 overflow-hidden">
      <div className="space-y-1">
        {logs.map((log, index) => (
          <motion.div
            key={index}
            className="flex items-start gap-2 text-xs font-mono"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="text-cyan-400/50">[{log.time}]</span>
            <span className={log.type === 'success' ? 'text-green-400' : 'text-cyan-400'}>
              {log.message}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
