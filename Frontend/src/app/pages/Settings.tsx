import { motion } from 'motion/react';
import { Settings as SettingsIcon, Volume2, Bell, Shield, Palette } from 'lucide-react';

export function Settings() {
  return (
    <div className="container mx-auto px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-cyan-400 tracking-wider font-mono mb-2">
          SYSTEM SETTINGS
        </h1>
        <p className="text-cyan-400/70 font-mono text-sm">Configuration & Preferences</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-6">
        {/* Audio Settings */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Volume2 className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">AUDIO</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-cyan-400/70 font-mono text-sm">Master Volume</span>
                <span className="text-cyan-400 font-mono text-sm">75%</span>
              </div>
              <div className="h-2 bg-gray-950/50 rounded overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: '75%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-cyan-400/70 font-mono text-sm">Voice Recognition</span>
                <span className="text-cyan-400 font-mono text-sm">90%</span>
              </div>
              <div className="h-2 bg-gray-950/50 rounded overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: '90%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-cyan-400/70 font-mono text-sm">Notifications</span>
                <span className="text-cyan-400 font-mono text-sm">50%</span>
              </div>
              <div className="h-2 bg-gray-950/50 rounded overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: '50%' }} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">NOTIFICATIONS</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: 'System Alerts', enabled: true },
              { label: 'Security Warnings', enabled: true },
              { label: 'Performance Reports', enabled: true },
              { label: 'Network Updates', enabled: false },
              { label: 'Maintenance Reminders', enabled: true },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-cyan-400 font-mono text-sm">{item.label}</span>
                <div
                  className={`w-12 h-6 rounded-full border-2 ${
                    item.enabled ? 'bg-cyan-400/30 border-cyan-400' : 'bg-gray-950/50 border-cyan-400/30'
                  } relative cursor-pointer`}
                >
                  <motion.div
                    className="absolute top-0.5 w-4 h-4 rounded-full bg-cyan-400"
                    animate={{ left: item.enabled ? '24px' : '2px' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Security */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">SECURITY</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Biometric Lock', enabled: true },
              { label: 'Two-Factor Auth', enabled: true },
              { label: 'Auto Logout', enabled: true },
              { label: 'Encryption', enabled: true },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-cyan-400 font-mono text-sm">{item.label}</span>
                <motion.div
                  className="w-3 h-3 rounded-full bg-green-400"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ boxShadow: '0 0 10px rgba(34, 197, 94, 0.8)' }}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Display */}
        <motion.div
          className="bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">DISPLAY</h2>
          </div>
          <div className="space-y-4">
            <div>
              <span className="text-cyan-400/70 font-mono text-sm block mb-2">Theme</span>
              <div className="grid grid-cols-3 gap-2">
                {['Dark Cybernetic', 'Classic', 'Neon'].map((theme, i) => (
                  <div
                    key={i}
                    className={`p-2 border rounded text-center cursor-pointer ${
                      i === 0
                        ? 'border-cyan-400 bg-cyan-400/20'
                        : 'border-cyan-400/30 bg-gray-950/50'
                    }`}
                  >
                    <span className="text-cyan-400 font-mono text-xs">{theme}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-cyan-400/70 font-mono text-sm">Brightness</span>
                <span className="text-cyan-400 font-mono text-sm">85%</span>
              </div>
              <div className="h-2 bg-gray-950/50 rounded overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: '85%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-cyan-400/70 font-mono text-sm">Contrast</span>
                <span className="text-cyan-400 font-mono text-sm">70%</span>
              </div>
              <div className="h-2 bg-gray-950/50 rounded overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: '70%' }} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* System Info */}
        <motion.div
          className="col-span-2 bg-gray-900/30 border border-cyan-400/30 rounded p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <SettingsIcon className="w-8 h-8 text-cyan-400" />
            <h2 className="text-cyan-400 font-mono tracking-wider">SYSTEM INFORMATION</h2>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <span className="text-cyan-400/50 font-mono text-xs">VERSION</span>
              <div className="text-cyan-400 font-mono">J.A.R.V.I.S. OS v2.8.1</div>
            </div>
            <div>
              <span className="text-cyan-400/50 font-mono text-xs">BUILD</span>
              <div className="text-cyan-400 font-mono">20260525.1432</div>
            </div>
            <div>
              <span className="text-cyan-400/50 font-mono text-xs">CORE</span>
              <div className="text-cyan-400 font-mono">ARC REACTOR MK-VII</div>
            </div>
            <div>
              <span className="text-cyan-400/50 font-mono text-xs">LAST UPDATE</span>
              <div className="text-cyan-400 font-mono">2026-05-20</div>
            </div>
            <div>
              <span className="text-cyan-400/50 font-mono text-xs">UPTIME</span>
              <div className="text-cyan-400 font-mono">47 DAYS 12 HRS</div>
            </div>
            <div>
              <span className="text-cyan-400/50 font-mono text-xs">STATUS</span>
              <div className="text-green-400 font-mono">OPTIMAL</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
