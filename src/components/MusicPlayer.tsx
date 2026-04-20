import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  { id: 1, title: 'NEURAL_STATIC', artist: 'AI_G0D', duration: '2:45' },
  { id: 2, title: 'CYBER_PULSE', artist: 'SYNTH_ENTITY', duration: '3:12' },
  { id: 3, title: 'GLITCHED_VORTEX', artist: 'NULL_POINTER', duration: '4:01' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<number>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 1));
      }, 500);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-md p-6 glitch-border relative overflow-hidden">
      {/* Background static visualization effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <div className="flex gap-1 h-full items-end justify-center">
            {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                    key={i}
                    animate={{ height: isPlaying ? [10, 40, 20, 60, 30] : 5 }}
                    transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "steps(5)" }}
                    className="w-2 bg-cyan"
                />
            ))}
        </div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-magenta to-cyan flex items-center justify-center relative overflow-hidden group">
            <Music className="text-black z-10" size={32} />
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 border-4 border-dashed border-black/20" 
            />
          </div>
          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="truncate"
              >
                <div className="text-xl font-bold glitch-shadow-cyan truncate">{currentTrack.title}</div>
                <div className="text-xs text-magenta flex items-center gap-2">
                  <span className="animate-pulse">●</span> {currentTrack.artist}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="h-1 bg-white/10 w-full relative">
            <motion.div 
              className="h-full bg-cyan shadow-[0_0_10px_#00ffff]" 
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
            <div className="absolute top-2 w-full flex justify-between text-[10px] opacity-60">
              <span>0:00</span>
              <span>{currentTrack.duration}</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8">
          <button onClick={prevTrack} className="text-cyan hover:text-white transition-colors">
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-none border-2 border-cyan flex items-center justify-center text-cyan hover:bg-cyan hover:text-black transition-all transform hover:scale-110 active:scale-95"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>

          <button onClick={nextTrack} className="text-cyan hover:text-white transition-colors">
            <SkipForward size={24} />
          </button>
        </div>

        <div className="mt-8 flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-[0.2em]">
            <Volume2 size={12} />
            <span>Audio_Sync_Active</span>
            <div className="flex-1 h-[1px] bg-white/10" />
            <span>v1.0.3_SYS</span>
        </div>
      </div>
    </div>
  );
}
