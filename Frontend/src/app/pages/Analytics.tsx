import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Activity, Zap } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const performanceData = [
  { name: '00:00', value: 65 },
  { name: '04:00', value: 72 },
  { name: '08:00', value: 68 },
  { name: '12:00', value: 80 },
  { name: '16:00', value: 75 },
  { name: '20:00', value: 88 },
  { name: '24:00', value: 85 },
];

const resourceData = [
  { name: 'Mon', cpu: 45, ram: 60, power: 70 },
  { name: 'Tue', cpu: 52, ram: 65, power: 75 },
  { name: 'Wed', cpu: 48, ram: 58, power: 72 },
  { name: 'Thu', cpu: 60, ram: 70, power: 80 },
  { name: 'Fri', cpu: 55, ram: 68, power: 78 },
  { name: 'Sat', cpu: 42, ram: 55, power: 65 },
  { name: 'Sun', cpu: 38, ram: 50, power: 60 },
];

export function Analytics() {
  return (
    <div className="container mx-auto px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-cyan-400 tracking-wider font-mono mb-2">
          ANALYTICS DASHBOARD
        </h1>
        <p className="text-cyan-400/70 font-mono text-sm">Performance Metrics & System Analysis</p>
      </motion.div>

      <div className="grid grid-cols-4 gap-6 mb-6">
        {/* Metric Cards */}
        {[
          { icon: Activity, label: 'UPTIME', value: '99.9%', change: '+0.2%' },
          { icon: TrendingUp, label: 'EFFICIENCY', value: '94%', change: '+5%' },
          { icon: Zap, label: 'POWER USAGE', value: '89%', change: '-3%' },
          { icon: BarChart3, label: 'TASKS COMPLETED', value: '1,247', change: '+127' },
        ].map((metric, i) => (
          <motion.div
            key={i}
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <metric.icon className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400/70 font-mono text-xs">{metric.label}</span>
            </div>
            <div className="text-3xl font-bold text-cyan-400 font-mono mb-1">{metric.value}</div>
            <div className="text-green-400 font-mono text-xs">{metric.change}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Performance Chart */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <h2 className="text-cyan-400 font-mono tracking-wider mb-4">PERFORMANCE TREND</h2>
          <div style={{ height: '250px', width: '100%', minHeight: '250px', minWidth: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="perfGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#22d3ee" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                <YAxis stroke="#22d3ee" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#22d3ee"
                  strokeWidth={2}
                  fill="url(#perfGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Resource Usage */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <h2 className="text-cyan-400 font-mono tracking-wider mb-4">RESOURCE USAGE</h2>
          <div style={{ height: '250px', width: '100%', minHeight: '250px', minWidth: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={resourceData}>
                <XAxis dataKey="name" stroke="#22d3ee" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                <YAxis stroke="#22d3ee" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                <Line type="monotone" dataKey="cpu" stroke="#22d3ee" strokeWidth={2} dot={{ fill: '#22d3ee', r: 3 }} />
                <Line type="monotone" dataKey="ram" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4', r: 3 }} />
                <Line type="monotone" dataKey="power" stroke="#0891b2" strokeWidth={2} dot={{ fill: '#0891b2', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#22d3ee] rounded-full" />
              <span className="text-cyan-400/70 font-mono text-xs">CPU</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#06b6d4] rounded-full" />
              <span className="text-cyan-400/70 font-mono text-xs">RAM</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#0891b2] rounded-full" />
              <span className="text-cyan-400/70 font-mono text-xs">POWER</span>
            </div>
          </div>
        </motion.div>

        {/* System Events */}
        <motion.div
          className="col-span-2 bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <h2 className="text-cyan-400 font-mono tracking-wider mb-4">RECENT SYSTEM EVENTS</h2>
          <div className="space-y-2">
            {[
              { time: '14:32:15', event: 'Power optimization completed', status: 'success' },
              { time: '13:45:02', event: 'Neural network calibration successful', status: 'success' },
              { time: '12:18:47', event: 'Security scan initiated', status: 'info' },
              { time: '11:05:33', event: 'System backup completed', status: 'success' },
              { time: '10:22:19', event: 'Network diagnostics running', status: 'info' },
              { time: '09:47:56', event: 'Performance optimization applied', status: 'success' },
            ].map((event, i) => (
              <div
                key={i}
                className="flex items-center gap-4 bg-gray-950/50 border border-cyan-400/20 rounded p-3"
              >
                <span className="text-cyan-400/50 font-mono text-xs whitespace-nowrap">{event.time}</span>
                <span className="text-cyan-400 font-mono text-xs flex-1">{event.event}</span>
                <div className={`w-2 h-2 rounded-full ${event.status === 'success' ? 'bg-green-400' : 'bg-cyan-400'}`}
                  style={{ boxShadow: `0 0 10px ${event.status === 'success' ? 'rgba(34, 197, 94, 0.8)' : 'rgba(34, 211, 238, 0.8)'}` }}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
