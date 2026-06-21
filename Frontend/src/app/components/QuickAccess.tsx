import { Calendar, Mail, Bell, User, Camera, FolderOpen, Hexagon, Settings } from 'lucide-react';
import { motion } from 'motion/react';

const quickAccessItems = [
  { icon: Calendar, label: 'CALENDAR' },
  { icon: Mail, label: 'MESSAGES' },
  { icon: Bell, label: 'ALERTS' },
  { icon: User, label: 'CONTACTS' },
  { icon: Camera, label: 'CAMERAS' },
  { icon: FolderOpen, label: 'FILES' },
  { icon: Hexagon, label: 'HOLO PROJECTOR' },
  { icon: Settings, label: 'SETTINGS' },
];

export function QuickAccess() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {quickAccessItems.map((item, index) => (
        <motion.button
          key={item.label}
          className="flex flex-col items-center gap-1.5 p-3 bg-gray-900/30 border border-cyan-400/20 hover:border-cyan-400/60 hover:bg-cyan-400/10 rounded transition-all group"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <item.icon className="w-5 h-5 text-cyan-400" />
          <span className="text-[10px] text-cyan-400/70 tracking-wider font-mono">
            {item.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
