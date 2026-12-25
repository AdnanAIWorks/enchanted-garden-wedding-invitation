import React from 'react';
import { Volume2, VolumeX, RotateCcw, Play, Pause, Film, Mail } from 'lucide-react';

interface ControlsBarProps {
  currentSceneIndex: number;
  totalScenes: number;
  overallProgress: number;
  isMuted: boolean;
  isPlaying: boolean;
  onToggleMute: () => void;
  onTogglePlay: () => void;
  onReplay: () => void;
  onOpenRsvp: () => void;
  onOpenRemotionPlayer: () => void;
  onJumpToScene: (index: number) => void;
}

export const ControlsBar: React.FC<ControlsBarProps> = ({
  currentSceneIndex,
  totalScenes,
  overallProgress,
  isMuted,
  isPlaying,
  onToggleMute,
  onTogglePlay,
  onReplay,
  onOpenRsvp,
  onOpenRemotionPlayer,
  onJumpToScene,
}) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 sm:p-6 pb-safe pointer-events-none flex flex-col items-center gap-3">
      {/* 12-scene minimal progress navigation dots */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/80 backdrop-blur-md border border-champagne-500/20 shadow-xl">
        {Array.from({ length: totalScenes }).map((_, idx) => {
          const isActive = idx === currentSceneIndex;
          const isPassed = idx < currentSceneIndex;

          return (
            <button
              key={idx}
              onClick={() => onJumpToScene(idx)}
              title={`Jump to Scene ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-6 bg-gold-400 shadow-[0_0_8px_rgba(212,175,55,0.8)]'
                  : isPassed
                  ? 'w-2 bg-champagne-300/60'
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          );
        })}
      </div>

      {/* Main floating control capsule */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-full bg-forest-900/90 backdrop-blur-lg border border-champagne-500/35 shadow-[0_15px_40px_rgba(0,0,0,0.85)]">
        {/* Play / Pause Autoplay */}
        <button
          onClick={onTogglePlay}
          title={isPlaying ? 'Pause auto-progress' : 'Play auto-progress'}
          className="p-2 sm:p-2.5 rounded-full text-champagne-200 hover:text-white hover:bg-forest-800/80 transition-all active:scale-95 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-gold-400" />
          ) : (
            <Play className="w-4 h-4 text-gold-400 fill-gold-400" />
          )}
        </button>

        {/* Replay */}
        <button
          onClick={onReplay}
          title="Replay from start"
          className="p-2 sm:p-2.5 rounded-full text-champagne-200 hover:text-white hover:bg-forest-800/80 transition-all active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <div className="w-[1px] h-4 bg-champagne-500/25 mx-0.5" />

        {/* Sound Toggle (Mute / Unmute) with explicit label */}
        <button
          onClick={onToggleMute}
          title={isMuted ? 'Sound OFF - Tap to Unmute' : 'Sound ON - Tap to Mute'}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 active:scale-95 cursor-pointer ${
            isMuted
              ? 'bg-red-950/40 text-champagne-300/70 border border-red-500/20'
              : 'bg-champagne-500/20 text-gold-300 border border-gold-400/35 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
          }`}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-champagne-400/80" />
          ) : (
            <Volume2 className="w-4 h-4 text-gold-400 animate-pulse" />
          )}
          <span className="text-[11px] font-sans font-medium tracking-wider uppercase">
            {isMuted ? 'Sound OFF' : 'Sound ON'}
          </span>
        </button>

        <div className="w-[1px] h-4 bg-champagne-500/25 mx-0.5 hidden sm:block" />

        {/* Watch Remotion Film */}
        <button
          onClick={onOpenRemotionPlayer}
          title="View & Download Remotion Master Video"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-800/80 hover:bg-forest-700/80 text-champagne-200 border border-champagne-500/30 transition-all active:scale-95 cursor-pointer text-[11px] font-sans font-medium tracking-wider uppercase"
        >
          <Film className="w-3.5 h-3.5 text-gold-400" />
          <span>Remotion Video</span>
        </button>

        {/* Quick RSVP Button */}
        <button
          onClick={onOpenRsvp}
          title="RSVP & Wedding Details"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-forest-900 font-sans font-semibold text-[11px] tracking-wider uppercase shadow-md shadow-gold-500/25 transition-all active:scale-95 cursor-pointer"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>RSVP</span>
        </button>
      </div>
    </div>
  );
};
