import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center p-4 gap-8 overflow-y-auto bg-[#020202]">
      {/* Scanline Overlay */}
      <div className="scanlines"></div>

      {/* Grid Background Effect */}
      <div 
        className="fixed inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* Main Content */}
      <div className="w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8 relative z-10 items-start justify-center xl:p-8">
        
        {/* Center: Game */}
        <div className="flex-grow w-full max-w-3xl flex items-center justify-center order-2 lg:order-1">
          <SnakeGame />
        </div>

        {/* Right Side: Music Player & Logs */}
        <div className="w-full lg:w-96 flex flex-col gap-6 order-1 lg:order-2 shrink-0 lg:mt-12">
          <div className="border border-fuchsia-500/50 p-4 bg-black text-xs font-mono text-fuchsia-400 shadow-[0_0_15px_rgba(255,0,255,0.2)] relative">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-fuchsia-500 animate-pulse"></div>
            <p className="glitch-text" data-text="WARNING: UNAUTHORIZED ACCESS DETECTED">
              WARNING: UNAUTHORIZED ACCESS DETECTED
            </p>
            <p className="mt-4 text-cyan-400 animate-pulse">&gt; LOADING RECREATIONAL MODULE...</p>
            <p className="mt-2 text-cyan-400/70">&gt; SYNCING AUDIO SIGNATURES...</p>
            <p className="mt-2 text-cyan-400/50">&gt; INITIALIZING AI MUSIC CORES...</p>
            <p className="mt-4 text-gray-500">// ALL SYSTEMS NOMINAL</p>
          </div>
          
          <MusicPlayer />
        </div>
        
      </div>
    </div>
  );
}
