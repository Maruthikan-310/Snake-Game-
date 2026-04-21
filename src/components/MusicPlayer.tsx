import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, SquareTerminal } from 'lucide-react';

const TRACKS = [
  {
    title: 'AI_PROTOCOL_01.dat',
    artist: 'NEURAL_CONSTRUCT',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    title: 'GLITCH_MATRIX_v2.wav',
    artist: 'SYNTH_OVERLORD',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    title: 'VOID_RUNTIME_ERROR.mp3',
    artist: 'KERNEL_PANIC',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    
    // Attempt playback when track changes or component mounts if it was previously playing
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrackIndex]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const track = TRACKS[currentTrackIndex];

  return (
    <div className="flex flex-col gap-4 p-4 neon-border-cyan bg-black bg-opacity-80">
      <div className="flex items-center justify-between border-b border-fuchsia-500 pb-2">
        <div className="flex items-center gap-2">
          <SquareTerminal className="w-5 h-5 text-fuchsia-500" />
          <h2 className="text-xl font-pixel text-fuchsia-500 glitch-text" data-text="AUDIO_SYS">AUDIO_SYS</h2>
        </div>
        <div className="flex gap-1 h-6 items-end">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className={`visualizer-bar ${i % 2 === 0 ? 'magenta' : ''}`}
              style={{
                animationPlayState: isPlaying ? 'running' : 'paused',
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1 my-2">
        <span className="text-sm text-cyan-200">NOW PLAYING //</span>
        <span className="font-pixel text-cyan-400 text-xs sm:text-sm truncate">
          &gt; {track.title}
        </span>
        <span className="text-xs text-fuchsia-400">BY: {track.artist}</span>
      </div>

      <div className="flex items-center justify-center gap-4 mt-2">
        <button 
          onClick={skipBackward}
          className="p-2 hover:bg-cyan-900 neon-border-cyan text-cyan-400 transition-colors"
        >
          <SkipBack className="w-6 h-6" />
        </button>
        <button 
          onClick={togglePlay}
          className="p-3 bg-fuchsia-900 bg-opacity-20 hover:bg-opacity-50 neon-border-magenta text-fuchsia-500 transition-colors"
        >
          {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
        </button>
        <button 
          onClick={skipForward}
          className="p-2 hover:bg-cyan-900 neon-border-cyan text-cyan-400 transition-colors"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      <audio 
        ref={audioRef}
        src={track.url}
        onEnded={skipForward}
      />
    </div>
  );
}
