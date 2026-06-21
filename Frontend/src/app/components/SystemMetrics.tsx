import { motion } from 'motion/react';

interface SystemMetricsProps {
  cpuUsage: number;
  ramUsage: number;
  powerLevel: number;
  uptime: string;
}

export function SystemMetrics({ cpuUsage, ramUsage, powerLevel, uptime }: SystemMetricsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-cyan-400 text-xs tracking-wider">CPU USAGE</span>
        <div className="flex items-center gap-2">
          <div className="w-20 h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${cpuUsage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <span className="text-cyan-400 text-sm font-mono">{cpuUsage}%</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-cyan-400 text-xs tracking-wider">RAM USAGE</span>
        <div className="flex items-center gap-2">
          <div className="w-20 h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${ramUsage}%` }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
            />
          </div>
          <span className="text-cyan-400 text-sm font-mono">{ramUsage}%</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-cyan-400 text-xs tracking-wider">POWER LEVEL</span>
        <div className="flex items-center gap-2">
          <div className="w-20 h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${powerLevel}%` }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            />
          </div>
          <span className="text-cyan-400 text-sm font-mono">{powerLevel}%</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-cyan-400 text-xs tracking-wider">SYSTEM UPTIME</span>
        <span className="text-cyan-400 text-sm font-mono">{uptime}</span>
      </div>
    </div>
  );
}
