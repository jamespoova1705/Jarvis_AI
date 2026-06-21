import { motion } from 'motion/react';
import { Shield, Lock, Eye, AlertTriangle } from 'lucide-react';

export function Security() {
  return (
    <div className="container mx-auto px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-cyan-400 tracking-wider font-mono mb-2">
          SECURITY PROTOCOLS
        </h1>
        <p className="text-cyan-400/70 font-mono text-sm">Defense Systems & Threat Monitoring</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-6">
        {/* Threat Level */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">THREAT LEVEL</h2>
          </div>
          <div className="text-6xl font-bold text-green-400 font-mono mb-2">MINIMAL</div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-mono">
              <span className="text-cyan-400/70">Active Threats:</span>
              <span className="text-green-400">0</span>
            </div>
            <div className="flex justify-between text-sm font-mono">
              <span className="text-cyan-400/70">Blocked Attempts:</span>
              <span className="text-cyan-400">1,247</span>
            </div>
            <div className="flex justify-between text-sm font-mono">
              <span className="text-cyan-400/70">Last Scan:</span>
              <span className="text-cyan-400">2 MIN AGO</span>
            </div>
          </div>
        </motion.div>

        {/* Defense Systems */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">DEFENSE SYSTEMS</h2>
          </div>
          <div className="space-y-3">
            {['Firewall', 'Encryption', 'Anti-Malware', 'Intrusion Detection'].map((system, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-cyan-400 font-mono text-sm">{system}</span>
                <motion.div
                  className="w-3 h-3 rounded-full bg-green-400"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  style={{ boxShadow: '0 0 10px rgba(34, 197, 94, 0.8)' }}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Security Cameras */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Eye className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">SURVEILLANCE</h2>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((cam) => (
              <div
                key={cam}
                className="aspect-video bg-gray-950/50 border border-cyan-400/30 rounded flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-cyan-400 font-mono text-xs mb-1">CAM {cam}</div>
                  <motion.div
                    className="w-2 h-2 rounded-full bg-green-400 mx-auto"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">RECENT ALERTS</h2>
          </div>
          <div className="space-y-3">
            {[
              { time: '14:32', msg: 'Unauthorized access blocked', level: 'warning' },
              { time: '12:15', msg: 'Security patch applied', level: 'success' },
              { time: '09:47', msg: 'System scan completed', level: 'info' },
            ].map((alert, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="text-cyan-400/50 font-mono text-xs whitespace-nowrap">{alert.time}</div>
                <div className="flex-1">
                  <div className="text-cyan-400 font-mono text-xs">{alert.msg}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
