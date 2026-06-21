import { motion } from 'motion/react';
import { Radio, Satellite, Phone, Mail } from 'lucide-react';

export function Communications() {
  return (
    <div className="container mx-auto px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-cyan-400 tracking-wider font-mono mb-2">
          COMMUNICATIONS
        </h1>
        <p className="text-cyan-400/70 font-mono text-sm">Global Network & Data Transfer</p>
      </motion.div>

      <div className="grid grid-cols-3 gap-6">
        {/* Satellite Link */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Satellite className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">SATELLITE LINK</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between font-mono text-sm">
              <span className="text-cyan-400/70">Signal Strength:</span>
              <span className="text-green-400">98%</span>
            </div>
            <div className="flex justify-between font-mono text-sm">
              <span className="text-cyan-400/70">Latency:</span>
              <span className="text-cyan-400">12ms</span>
            </div>
            <div className="flex justify-between font-mono text-sm">
              <span className="text-cyan-400/70">Bandwidth:</span>
              <span className="text-cyan-400">10 Gbps</span>
            </div>
            <div className="h-20 border border-cyan-400/30 rounded bg-gray-950/50 flex items-end justify-around p-2">
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 bg-cyan-400 rounded-t"
                  animate={{ height: [10, Math.random() * 60 + 10, 10] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Active Connections */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Radio className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">ACTIVE CONNECTIONS</h2>
          </div>
          <div className="space-y-3">
            {[
              { name: 'STARK TOWER', status: 'ONLINE', strength: 100 },
              { name: 'AVENGERS HQ', status: 'ONLINE', strength: 95 },
              { name: 'MALIBU HOUSE', status: 'STANDBY', strength: 78 },
              { name: 'STARK INDUSTRIES', status: 'ONLINE', strength: 92 },
            ].map((conn, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-cyan-400 font-mono text-xs">{conn.name}</span>
                  <span className={`font-mono text-xs ${conn.status === 'ONLINE' ? 'text-green-400' : 'text-yellow-400'}`}>
                    {conn.status}
                  </span>
                </div>
                <div className="h-1 bg-gray-950/50 rounded overflow-hidden">
                  <motion.div
                    className="h-full bg-cyan-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${conn.strength}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Messages */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">MESSAGES</h2>
          </div>
          <div className="space-y-3">
            {[
              { from: 'PEPPER POTTS', msg: 'Meeting at 3 PM', priority: 'high' },
              { from: 'HAPPY HOGAN', msg: 'Security update required', priority: 'medium' },
              { from: 'NICK FURY', msg: 'Avengers assembly needed', priority: 'high' },
            ].map((message, i) => (
              <div
                key={i}
                className="bg-gray-950/50 border border-cyan-400/30 rounded p-3"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-cyan-400 font-mono text-xs font-bold">{message.from}</span>
                  <span className={`text-xs font-mono ${message.priority === 'high' ? 'text-red-400' : 'text-yellow-400'}`}>
                    {message.priority.toUpperCase()}
                  </span>
                </div>
                <p className="text-cyan-400/70 font-mono text-xs">{message.msg}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Global Map */}
        <motion.div
          className="col-span-3 bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <h2 className="text-cyan-400 font-mono tracking-wider mb-4">GLOBAL NETWORK</h2>
          <div className="relative h-64 bg-gray-950/50 border border-cyan-400/30 rounded overflow-hidden flex items-center justify-center">
            <motion.div
              className="w-96 h-48 rounded-full border-2 border-cyan-400 relative"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              style={{ boxShadow: '0 0 40px rgba(34, 211, 238, 0.4)' }}
            >
              {/* Grid lines */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute left-0 w-full h-px bg-cyan-400/20"
                  style={{ top: `${(i + 1) * 16.66}%` }}
                />
              ))}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute top-0 h-full w-px bg-cyan-400/20"
                  style={{ left: `${(i + 1) * 12.5}%` }}
                />
              ))}
              {/* Connection points */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-cyan-400"
                  style={{
                    left: `${Math.random() * 80 + 10}%`,
                    top: `${Math.random() * 80 + 10}%`,
                    boxShadow: '0 0 10px rgba(34, 211, 238, 0.8)'
                  }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
