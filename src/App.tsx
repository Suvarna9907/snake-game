import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Database, Shield, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col md:flex-row items-center justify-center p-4 gap-8">
      {/* Glitch Overlays */}
      <div className="scanline" />
      <div className="noise" />
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 p-8 flex flex-col gap-4 opacity-20 pointer-events-none hidden lg:flex">
        <div className="flex gap-2 items-center text-xs tracking-tighter"><Database size={14} /> STORAGE_LOAD: 98%</div>
        <div className="flex gap-2 items-center text-xs tracking-tighter"><Shield size={14} /> FIREWALL: STEALTH_MOD</div>
        <div className="flex gap-2 items-center text-xs tracking-tighter"><Zap size={14} /> PWR_DRAIN: CRITICAL_</div>
      </div>

      <div className="absolute bottom-0 right-0 p-8 opacity-20 pointer-events-none hidden lg:block text-right">
        <div className="text-[8px] tracking-[0.5em] mb-2 uppercase">RETR0_FUTURIST_OS // 2026.04.20</div>
        <div className="text-4xl font-bold glitch-shadow-cyan opacity-50">ERROR_404</div>
      </div>

      {/* Main Container - Left: Track Info/Player */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="flex flex-col gap-6 z-10 w-full max-w-sm"
      >
        <div className="p-4 border-l-4 border-magenta bg-magenta/5">
          <div className="text-magenta text-xs mb-1 flex items-center gap-2"><Terminal size={12} /> SESSION_LOG: ACTIVE</div>
          <h1 className="text-3xl font-bold tracking-tighter glitch-shadow-cyan leading-none">
            CORE_PLAYER_v3
          </h1>
        </div>
        
        <MusicPlayer />
      </motion.div>

      {/* Center Piece - Snake Game */}
      <motion.main 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-20"
      >
        <div className="mb-4 flex items-center justify-center gap-4">
           <div className="h-[2px] w-12 bg-magenta" />
           <span className="text-xl tracking-widest text-cyan font-bold italic">RETR0_SNAK3</span>
           <div className="h-[2px] w-12 bg-magenta" />
        </div>
        <SnakeGame />
      </motion.main>

      {/* Decorative Floating Symbols */}
      <motion.div 
        animate={{ 
          y: [0, -10, 0],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-20 text-magenta text-6xl font-bold select-none pointer-events-none"
      >
        ∑</motion.div>
      <motion.div 
        animate={{ 
          y: [0, 10, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-40 left-40 text-cyan text-4xl font-bold select-none pointer-events-none"
      >
        ⌬
      </motion.div>
    </div>
  );
}
