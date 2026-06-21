import { motion } from 'motion/react';
import { Mic, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SystemMetrics } from '../components/SystemMetrics';
import { CircularVisualization } from '../components/CircularVisualization';
import { CoreFunctions } from '../components/CoreFunctions';
import { NetworkStatus } from '../components/NetworkStatus';
import { VoiceRecognition } from '../components/VoiceRecognition';
import { QuickAccess } from '../components/QuickAccess';
import { PowerAnalytics } from '../components/PowerAnalytics';
import { SystemLogs } from '../components/SystemLogs';
import { HoloDisplay } from '../components/HoloDisplay';
import { StatusIndicator } from '../components/StatusIndicator';
import { BarChart } from '../components/BarChart';
import { checkHealth, getSystemMetrics, sendChat } from '../lib/api';

export function Dashboard() {
  const [online, setOnline] = useState(false);
  const [cpuUsage, setCpuUsage] = useState(0);
  const [ramUsage, setRamUsage] = useState(0);
  const [uptime, setUptime] = useState('00:00:00');
  const [query, setQuery] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const poll = async () => {
      const healthy = await checkHealth();
      setOnline(healthy);
      if (healthy) {
        const metrics = await getSystemMetrics();
        if (metrics) {
          setCpuUsage(metrics.cpu);
          setRamUsage(metrics.ram);
        }
      }
    };
    poll();
    const interval = setInterval(poll, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const h = String(Math.floor(elapsed / 3600)).padStart(2, '0');
      const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
      const s = String(elapsed % 60).padStart(2, '0');
      setUptime(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || loading) return;
    setLoading(true);
    setReply('');
    try {
      const response = await sendChat(query.trim());
      setReply(response);
      setQuery('');
    } catch (err) {
      setReply(err instanceof Error ? err.message : 'Connection failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-6">
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT PANEL */}
        <div className="col-span-3 space-y-6">
          {/* System Status */}
          <motion.div
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                className="w-16 h-16 relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute inset-0 border-2 border-cyan-400 rounded-full" />
                <div className="absolute inset-2 border-2 border-cyan-400/50 rounded-full" />
                <div className="absolute inset-4 bg-cyan-400 rounded-full"
                  style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.8)' }}
                />
              </motion.div>
              <div>
                <div className="text-cyan-400/50 text-xs tracking-wider font-mono">SYSTEM STATUS</div>
              </div>
            </div>
            <SystemMetrics
              cpuUsage={cpuUsage}
              ramUsage={ramUsage}
              powerLevel={online ? 89 : 0}
              uptime={uptime}
            />
          </motion.div>

          {/* Core Functions */}
          <motion.div
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="text-cyan-400/50 text-xs tracking-wider font-mono mb-4">
              CORE FUNCTIONS
            </div>
            <CoreFunctions />
          </motion.div>

          {/* Network Status */}
          <motion.div
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="text-cyan-400/50 text-xs tracking-wider font-mono mb-4">
              NETWORK STATUS
            </div>
            <NetworkStatus online={online} />
          </motion.div>
        </div>

        {/* CENTER PANEL */}
        <div className="col-span-6 space-y-6">
          {/* Main Title */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-5xl font-bold text-cyan-400 tracking-[0.3em] font-mono mb-2"
              style={{ textShadow: '0 0 20px rgba(34, 211, 238, 0.6)' }}
            >
              J.A.R.V.I.S.
            </div>
            <div className="text-sm text-cyan-400/70 tracking-[0.2em] font-mono">
              JUST A RATHER VERY INTELLIGENT SYSTEM
            </div>
          </motion.div>

          {/* Circular Visualization */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <CircularVisualization />
          </motion.div>

          {/* Voice Input Terminal */}
          <motion.div
            className="bg-gray-900/50 border border-cyan-400/40 rounded p-6 backdrop-blur-sm relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ boxShadow: '0 0 30px rgba(34, 211, 238, 0.2)' }}
          >
            {/* Decorative side lines */}
            <motion.div
              className="absolute left-0 top-1/2 w-20 h-px bg-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            />
            <motion.div
              className="absolute right-0 top-1/2 w-20 h-px bg-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            />

            {/* Waveform visualization */}
            <div className="flex items-center gap-1 justify-center mb-4">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-0.5 bg-cyan-400 rounded-full"
                  animate={{
                    height: [10, Math.random() * 20 + 5, 10],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </div>

            <div className="text-center text-cyan-400 font-mono tracking-wider text-lg mb-3">
              {loading ? 'PROCESSING...' : reply || 'HOW CAN I ASSIST YOU, SIR?'}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto mb-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command..."
                disabled={!online || loading}
                className="flex-1 bg-gray-950/50 border border-cyan-400/40 rounded px-3 py-2 text-cyan-400 font-mono text-sm placeholder:text-cyan-400/40 focus:outline-none focus:border-cyan-400 disabled:opacity-50"
              />
              <motion.button
                type="submit"
                disabled={!online || loading || !query.trim()}
                className="px-3 py-2 bg-cyan-400/20 border border-cyan-400 rounded text-cyan-400 disabled:opacity-50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>

            {/* Microphone Icon */}
            <div className="flex justify-center">
              <motion.div
                className="w-12 h-12 rounded-full bg-cyan-400/20 border-2 border-cyan-400 flex items-center justify-center cursor-pointer"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(34, 211, 238, 0.4)',
                    '0 0 40px rgba(34, 211, 238, 0.8)',
                    '0 0 20px rgba(34, 211, 238, 0.4)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mic className="w-5 h-5 text-cyan-400" />
              </motion.div>
            </div>
          </motion.div>

          {/* System Logs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="text-cyan-400/50 text-xs tracking-wider font-mono mb-2">
              SYSTEM LOGS
            </div>
            <SystemLogs />
          </motion.div>
        </div>

        {/* RIGHT PANEL */}
        <div className="col-span-3 space-y-6">
          {/* J.A.R.V.I.S. Feed */}
          <motion.div
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-cyan-400/50 text-xs tracking-wider font-mono">
                J.A.R.V.I.S. FEED
              </div>
              <div className="flex gap-1">
                <motion.div
                  className="w-2 h-2 rounded-full bg-cyan-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <motion.div
                  className="w-2 h-2 rounded-full bg-cyan-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
                />
              </div>
            </div>

            {/* Mini Globe Visualization */}
            <div className="relative h-24 mb-4 bg-gray-900/50 border border-cyan-400/30 rounded overflow-hidden flex items-center justify-center">
              <motion.div
                className="w-20 h-20 rounded-full border-2 border-cyan-400 relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{ boxShadow: '0 0 30px rgba(34, 211, 238, 0.4)' }}
              >
                {/* Latitude lines */}
                <div className="absolute top-1/4 left-0 w-full h-px bg-cyan-400/30" />
                <div className="absolute top-1/2 left-0 w-full h-px bg-cyan-400/50" />
                <div className="absolute top-3/4 left-0 w-full h-px bg-cyan-400/30" />
                {/* Longitude line */}
                <div className="absolute left-1/2 top-0 h-full w-px bg-cyan-400/50" />
              </motion.div>
            </div>

            <div className="space-y-3">
              <StatusIndicator label="DATA SYNC" value={online ? '100%' : 'OFFLINE'} status={online ? 'complete' : 'none'} />
              <StatusIndicator label="SYSTEM CHECK" value={online ? 'COMPLETE' : 'PENDING'} status={online ? 'complete' : 'active'} />
              <StatusIndicator label="THREATS" value="0" status="none" />
              <StatusIndicator label="UPDATES" value="NONE" status="none" />
            </div>

            {/* Bar Chart */}
            <div className="mt-4">
              <BarChart />
            </div>
          </motion.div>

          {/* Voice Recognition */}
          <motion.div
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="text-cyan-400/50 text-xs tracking-wider font-mono mb-3">
              VOICE RECOGNITION
            </div>
            <VoiceRecognition />
            <div className="mt-3 text-center">
              <StatusIndicator label="STATUS" value="ACTIVE" status="active" />
            </div>
          </motion.div>

          {/* Quick Access */}
          <motion.div
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="text-cyan-400/50 text-xs tracking-wider font-mono mb-4">
              QUICK ACCESS
            </div>
            <QuickAccess />
          </motion.div>

          {/* Holo Display */}
          <motion.div
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="text-cyan-400/50 text-xs tracking-wider font-mono mb-3">
              HOLO DISPLAY
            </div>
            <HoloDisplay />
          </motion.div>

          {/* Power Analytics */}
          <motion.div
            className="bg-gray-900/30 border border-cyan-400/30 rounded p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.1)' }}
          >
            <div className="text-cyan-400/50 text-xs tracking-wider font-mono mb-3">
              POWER ANALYTICS
            </div>
            <PowerAnalytics />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
