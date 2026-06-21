import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';

const data = [
  { value: 65 },
  { value: 72 },
  { value: 68 },
  { value: 80 },
  { value: 75 },
  { value: 88 },
  { value: 85 },
  { value: 89 },
  { value: 92 },
  { value: 88 },
  { value: 85 },
  { value: 89 },
];

export function PowerAnalytics() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <span className="text-cyan-400 text-xs tracking-wider font-mono">POWER STABLE</span>
        <motion.span
          className="text-4xl text-cyan-400 font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          89%
        </motion.span>
      </div>
      <div className="border border-cyan-400/30 rounded bg-gray-900/30" style={{ height: '96px', width: '100%', minHeight: '96px', minWidth: '100px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="powerGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke="#22d3ee"
              strokeWidth={2}
              fill="url(#powerGradient)"
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
