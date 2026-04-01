import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "SynthAI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/300/300"
  },
  {
    id: 2,
    title: "Cyber Rush",
    artist: "Neural Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/cyber2/300/300"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "Glitch Mind",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/digital3/300/300"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-md bg-black border-4 border-magenta-500 p-6 shadow-[8px_8px_0_#00ffff] font-pixel animate-flicker">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex items-center gap-6 mb-8">
        <motion.div 
          key={currentTrack.id}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="relative w-20 h-20 border-2 border-cyan-400 shadow-[4px_4px_0_#ff00ff]"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale contrast-200"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-magenta-500/20">
              <div className="flex gap-1 items-end h-6">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [4, 16, 8, 12, 4] }}
                    transition={{ repeat: Infinity, duration: 0.4, delay: i * 0.1 }}
                    className="w-1.5 bg-cyan-400"
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <div className="flex-1 overflow-hidden">
          <h3 className="text-cyan-400 font-bold text-xs truncate tracking-widest animate-glitch">{currentTrack.title}</h3>
          <p className="text-magenta-500 text-[8px] mt-1 uppercase tracking-widest opacity-80">SOURCE: {currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-4 w-full bg-black border-2 border-cyan-900 overflow-hidden relative">
          <motion.div 
            className="h-full bg-magenta-500 shadow-[0_0_10px_#ff00ff]"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-[8px] text-white mix-blend-difference">
            LOADING_DATA... {Math.round(progress)}%
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button className="text-cyan-900 hover:text-cyan-400 transition-colors">
          <Volume2 size={16} />
        </button>

        <div className="flex items-center gap-6">
          <button 
            onClick={skipBack}
            className="text-magenta-500 hover:text-magenta-400 transition-all active:translate-y-1"
          >
            <SkipBack fill="currentColor" size={24} />
          </button>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-cyan-500 border-2 border-magenta-500 flex items-center justify-center text-black shadow-[4px_4px_0_#ff00ff] hover:scale-105 transition-all active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            {isPlaying ? <Pause fill="black" size={24} /> : <Play fill="black" size={24} className="ml-1" />}
          </button>

          <button 
            onClick={skipForward}
            className="text-magenta-500 hover:text-magenta-400 transition-all active:translate-y-1"
          >
            <SkipForward fill="currentColor" size={24} />
          </button>
        </div>

        <button className="text-cyan-900 hover:text-cyan-400 transition-colors">
          <Music size={16} />
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        {DUMMY_TRACKS.map((_, i) => (
          <div 
            key={i} 
            className={`h-2 border border-cyan-500 transition-all duration-300 ${
              i === currentTrackIndex ? 'w-8 bg-magenta-500' : 'w-2 bg-black'
            }`} 
          />
        ))}
      </div>
    </div>

  );
};
