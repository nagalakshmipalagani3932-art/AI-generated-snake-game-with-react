/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden relative font-pixel">
      {/* Background Static Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://media.giphy.com/media/oEI9uWUPr9WUM/giphy.gif')] bg-cover mix-blend-screen" />
      
      <motion.header 
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-12 text-center z-10 animate-tear"
      >
        <h1 className="text-4xl md:text-6xl font-black tracking-widest uppercase animate-glitch">
          <span className="text-magenta-500" style={{ color: '#ff00ff' }}>SYSTEM</span>
          <span className="text-cyan-400">_ERROR</span>
        </h1>
        <p className="text-magenta-400 font-mono text-xs tracking-[0.2em] mt-2 uppercase opacity-80">
          [ PROTOCOL: 0x88-NEON-BEATS ] • [ STATUS: COMPROMISED ]
        </p>
      </motion.header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10">
        {/* Left Sidebar - Cryptic Logs */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden lg:flex lg:col-span-3 flex-col gap-6"
        >
          <div className="p-4 bg-black border-2 border-cyan-500/50 shadow-[4px_4px_0_#ff00ff]">
            <h4 className="text-[10px] font-bold text-magenta-500 uppercase tracking-widest mb-4 border-b border-magenta-500/30 pb-2">TERMINAL_LOGS</h4>
            <ul className="space-y-3 text-[9px] text-cyan-300 font-mono leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-magenta-500">{'>'}</span>
                INITIALIZING_GRID_SEQUENCE...
              </li>
              <li className="flex items-start gap-2">
                <span className="text-magenta-500">{'>'}</span>
                INJECTING_AUDIO_VIRUS_01...
              </li>
              <li className="flex items-start gap-2">
                <span className="text-magenta-500">{'>'}</span>
                USER_INPUT_DETECTED...
              </li>
              <li className="flex items-start gap-2">
                <span className="text-magenta-500">{'>'}</span>
                BYPASSING_SAFETY_PROTOCOLS...
              </li>
            </ul>
          </div>
          
          <div className="p-4 bg-black border-2 border-magenta-500/50 shadow-[4px_4px_0_#00ffff]">
            <h4 className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-2">CORE_TEMP</h4>
            <div className="text-2xl font-black text-white animate-flicker">99.9°C</div>
          </div>
        </motion.div>

        {/* Center - Snake Game */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-6 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Sidebar - Audio Control */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3 flex flex-col gap-6"
        >
          <MusicPlayer />
          
          <div className="p-4 bg-black border-2 border-cyan-500/50 shadow-[4px_4px_0_#ff00ff]">
            <h4 className="text-[10px] font-bold text-magenta-500 uppercase tracking-widest mb-4 border-b border-magenta-500/30 pb-2">FREQUENCY_ANALYSIS</h4>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-magenta-500 animate-ping" />
              <span className="text-[10px] font-mono text-cyan-300">SIGNAL_STRENGTH: 100%</span>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="mt-16 text-magenta-600 text-[8px] font-mono tracking-widest uppercase z-10 animate-flicker">
        [ SYSTEM_TIME: 01.04.2026 ] • [ ENCRYPTION: ACTIVE ] • [ ORIGIN: UNKNOWN ]
      </footer>
    </div>
  );
}


