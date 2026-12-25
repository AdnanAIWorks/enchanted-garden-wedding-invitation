import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Music2 } from 'lucide-react';

interface BeginOverlayProps {
  onBegin: () => void;
}

export const BeginOverlay: React.FC<BeginOverlayProps> = ({ onBegin }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#071009]/95 backdrop-blur-xl"
    >
      {/* Ambient background glow */}
      <div className="absolute w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-forest-600/30 via-champagne-500/15 to-blush-300/15 blur-3xl pointer-events-none animate-pulse" />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 0.2 }}
        className="relative max-w-sm w-full text-center space-y-6 p-8 sm:p-10 rounded-3xl bg-forest-900/80 border border-champagne-500/35 shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center justify-center gap-2 text-gold-400">
          <Sparkles className="w-4 h-4 animate-spin-slow" />
          <span className="text-[11px] tracking-[0.35em] uppercase font-sans font-light text-champagne-300">
            A Fairytale Invitation
          </span>
          <Sparkles className="w-4 h-4 animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-light tracking-[0.06em] text-ivory-50 gold-text-gradient">
            Adam &amp; Jamie
          </h1>
          <p className="font-cinzel text-xs tracking-[0.25em] uppercase text-champagne-200">
            Enchanted Garden Wedding
          </p>
        </div>

        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto" />

        <p className="font-serif italic text-base sm:text-lg text-ivory-100 font-light leading-relaxed">
          “An Enchanted Beginning — A Celebration of Love”
        </p>

        {/* Begin Experience CTA Button */}
        <div className="pt-2">
          <button
            onClick={onBegin}
            className="group relative w-full py-4 px-6 rounded-full bg-gradient-to-r from-gold-500 via-champagne-400 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-forest-900 font-sans font-medium text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_10px_30px_rgba(212,175,55,0.3)] transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center gap-2 overflow-hidden"
          >
            <span className="relative z-10 font-semibold tracking-widest">
              Begin Experience
            </span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-[11px] text-champagne-300/70 font-sans font-light">
          <Music2 className="w-3.5 h-3.5 text-gold-400" />
          <span>Includes continuous orchestral soundtrack</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
