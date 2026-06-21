import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export function Root() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isActivated, setIsActivated] = useState(false);
  const [showActivation, setShowActivation] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).toUpperCase();
  };

  const handleVoiceActivation = () => {
    setIsActivated(true);
    setTimeout(() => {
      setShowActivation(false);
    }, 2000);
  };

  const handleManualActivation = () => {
    handleVoiceActivation();
  };

  const navItems = [
    { path: '/', label: 'DASHBOARD' },
    { path: '/security', label: 'SECURITY' },
    { path: '/communications', label: 'COMMS' },
    { path: '/analytics', label: 'ANALYTICS' },
    { path: '/settings', label: 'SETTINGS' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white overflow-hidden relative">
      {/* Hexagonal background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0 L30 10 L30 30 L20 40 L10 30 L10 10 Z' fill='none' stroke='%2322d3ee' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Voice Activation Overlay */}
      <AnimatePresence>
        {showActivation && !isActivated && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a0e17] z-50 flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-6xl font-bold text-cyan-400 tracking-[0.3em] font-mono mb-4"
                  style={{ textShadow: '0 0 30px rgba(34, 211, 238, 0.8)' }}
                >
                  J.A.R.V.I.S.
                </div>
                <div className="text-lg text-cyan-400/70 tracking-[0.2em] font-mono mb-12">
                  JUST A RATHER VERY INTELLIGENT SYSTEM
                </div>
                <motion.button
                  onClick={handleManualActivation}
                  className="px-8 py-3 bg-cyan-400/20 border-2 border-cyan-400 rounded text-cyan-400 font-mono tracking-wider hover:bg-cyan-400/30 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.4)' }}
                >
                  ACTIVATE JARVIS
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
        {isActivated && showActivation && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a0e17] z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="text-center"
            >
              <div className="text-6xl font-bold text-cyan-400 tracking-[0.3em] font-mono"
                style={{ textShadow: '0 0 50px rgba(34, 211, 238, 1)' }}
              >
                SYSTEMS ONLINE
              </div>
              <div className="text-xl text-cyan-400 font-mono mt-4">
                Welcome, Sir
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Top Navigation Bar */}
      <div className="relative border-b border-cyan-400/30 bg-gray-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          {/* Left: Logo */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="text-sm font-mono text-cyan-400 tracking-wider">
              J.A.R.V.I.S. OS
            </div>
            <div className="text-xs text-cyan-400/50 font-mono">
              v2.8.1
            </div>
          </motion.div>

          {/* Center: Nav Items */}
          <motion.nav
            className="flex items-center gap-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {navItems.map((item, i) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-xs font-mono tracking-wider transition-colors ${
                  location.pathname === item.path
                    ? 'text-cyan-400'
                    : 'text-cyan-400/70 hover:text-cyan-400'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>

          {/* Right: Date and Time */}
          <motion.div
            className="flex flex-col items-end"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="text-xs text-cyan-400/50 font-mono">
              {formatDate(currentTime)}
            </div>
            <div className="text-2xl text-cyan-400 font-mono font-bold tracking-wider">
              {formatTime(currentTime)}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <Outlet />
    </div>
  );
}
