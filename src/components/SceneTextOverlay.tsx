import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SCENES, WEDDING_DETAILS } from '../weddingData';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';

interface SceneTextOverlayProps {
  currentSceneIndex: number;
  sceneProgress: number;
  onOpenRsvp?: () => void;
  onOpenDownload?: () => void;
}

export const SceneTextOverlay: React.FC<SceneTextOverlayProps> = ({
  currentSceneIndex,
  onOpenRsvp,
  onOpenDownload,
}) => {
  const scene = SCENES[currentSceneIndex] || SCENES[0];

  return (
    <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between p-6 sm:p-10 pt-safe pb-safe">
      {/* Top subtle scene pill counter */}
      <div className="flex items-center justify-between w-full">
        <motion.div
          key={`pill-${scene.id}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900/60 backdrop-blur-md border border-champagne-500/25 shadow-lg"
        >
          <Sparkles className="w-3 h-3 text-gold-400" />
          <span className="text-[10px] tracking-[0.25em] uppercase text-champagne-200 font-sans font-light">
            {scene.badge || `Scene ${scene.id}`}
          </span>
        </motion.div>

        <div className="text-[10px] tracking-[0.2em] text-champagne-300/70 font-sans font-light bg-forest-900/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-champagne-500/20">
          {String(currentSceneIndex + 1).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}
        </div>
      </div>

      {/* Main Center Editorial Scene Typography */}
      <div className="my-auto flex flex-col items-center justify-center text-center px-2">
        <AnimatePresence mode="wait">
          {/* SCENE 1 — THE ENCHANTED GARDEN */}
          {scene.id === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 max-w-sm"
            >
              <p className="font-script text-2xl sm:text-3xl text-blush-200 tracking-wide">
                Welcome to
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-[0.06em] text-ivory-100 gold-text-gradient drop-shadow-md">
                An Enchanted Beginning
              </h1>
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto" />
              <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] uppercase text-champagne-200 font-normal">
                A Celebration of Love
              </p>
            </motion.div>
          )}

          {/* SCENE 2 — THE GARDEN GATE */}
          {scene.id === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -20 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xs sm:max-w-sm space-y-4 bg-forest-900/40 backdrop-blur-sm p-6 rounded-2xl border border-champagne-500/15"
            >
              <div className="w-8 h-[1px] bg-gold-400/60 mx-auto" />
              <p className="font-serif italic text-lg sm:text-2xl text-ivory-100 leading-relaxed font-light">
                “Some stories are written in the stars, others bloom in the garden.”
              </p>
              <div className="w-8 h-[1px] bg-gold-400/60 mx-auto" />
            </motion.div>
          )}

          {/* SCENE 3 — THE MAGICAL FLORAL ARCH */}
          {scene.id === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 max-w-sm"
            >
              <p className="font-sans text-[11px] sm:text-xs tracking-[0.3em] uppercase text-champagne-300 font-light">
                Together with their families
              </p>
              <div className="space-y-1">
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-ivory-50 tracking-[0.05em] gold-text-gradient">
                  Adam Williams
                </h2>
                <span className="font-script text-3xl sm:text-4xl text-gold-400 block my-1">
                  &amp;
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-ivory-50 tracking-[0.05em] gold-text-gradient">
                  Jamie Anderson
                </h2>
              </div>
            </motion.div>
          )}

          {/* SCENE 4 — THE FLOWER DETAILS */}
          {scene.id === 4 && (
            <motion.div
              key="scene-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="max-w-xs space-y-3 bg-forest-900/45 backdrop-blur-sm p-6 rounded-2xl border border-champagne-500/15"
            >
              <p className="font-serif italic text-xl sm:text-2xl text-ivory-100 font-light leading-relaxed">
                “Two hearts. One beautiful journey.”
              </p>
            </motion.div>
          )}

          {/* SCENE 5 — THE FLOATING PETALS */}
          {scene.id === 5 && (
            <motion.div
              key="scene-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="max-w-xs sm:max-w-sm space-y-3 bg-forest-900/45 backdrop-blur-sm p-6 rounded-2xl border border-champagne-500/15"
            >
              <p className="font-serif italic text-lg sm:text-2xl text-ivory-100 font-light leading-relaxed">
                “A love that grows more beautiful with every passing moment.”
              </p>
            </motion.div>
          )}

          {/* SCENE 6 — THE ROMANTIC GARDEN FOUNTAIN */}
          {scene.id === 6 && (
            <motion.div
              key="scene-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="max-w-xs sm:max-w-sm space-y-3 bg-forest-900/45 backdrop-blur-sm p-6 rounded-2xl border border-champagne-500/15"
            >
              <p className="font-serif italic text-lg sm:text-2xl text-ivory-100 font-light leading-relaxed">
                “Join us as we celebrate a lifetime of love.”
              </p>
            </motion.div>
          )}

          {/* SCENE 7 — THE WEDDING CEREMONY AISLE */}
          {scene.id === 7 && (
            <motion.div
              key="scene-7"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.9 }}
              className="max-w-sm space-y-4 bg-forest-900/60 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-champagne-500/30 shadow-2xl"
            >
              <div className="space-y-1">
                <span className="text-[10px] tracking-[0.35em] uppercase text-gold-400 font-sans block">
                  THE SACRED VOWS
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-[0.08em] text-ivory-50 gold-text-gradient">
                  THE WEDDING CEREMONY
                </h3>
              </div>

              <div className="w-12 h-[1px] bg-gold-400/40 mx-auto" />

              <div className="space-y-2.5 font-sans text-xs sm:text-sm text-champagne-100 font-light">
                <div className="flex items-center justify-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gold-400" />
                  <span>Saturday, 20 June 2027</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-gold-400" />
                  <span>4:30 PM</span>
                </div>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-400" />
                  <div className="text-center">
                    <p className="font-serif font-normal text-sm sm:text-base text-ivory-100">
                      The Grand Rose Estate
                    </p>
                    <p className="text-[11px] text-champagne-300/80">
                      1200 Rosewood Avenue, Beverly Hills, California
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 8 — THE LUXURY RECEPTION TABLE */}
          {scene.id === 8 && (
            <motion.div
              key="scene-8"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.9 }}
              className="max-w-sm space-y-4 bg-forest-900/60 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-champagne-500/30 shadow-2xl"
            >
              <div className="space-y-1">
                <span className="text-[10px] tracking-[0.35em] uppercase text-gold-400 font-sans block">
                  AN EVENING UNDER THE STARS
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-[0.08em] text-ivory-50 gold-text-gradient">
                  THE CELEBRATION CONTINUES
                </h3>
              </div>

              <div className="w-12 h-[1px] bg-gold-400/40 mx-auto" />

              <div className="space-y-2.5 font-sans text-xs sm:text-sm text-champagne-100 font-light">
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-gold-400" />
                  <span>Reception — 7:00 PM</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold-400" />
                  <span className="font-serif font-normal text-sm sm:text-base text-ivory-100">
                    The Grand Rose Ballroom
                  </span>
                </div>
                <div className="pt-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-champagne-500/10 border border-champagne-500/30 text-[11px] tracking-[0.2em] text-gold-300 font-medium uppercase">
                    Dress Code — Black Tie
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 9 — THE ENCHANTED TREE */}
          {scene.id === 9 && (
            <motion.div
              key="scene-9"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="max-w-xs sm:max-w-sm space-y-3 bg-forest-900/45 backdrop-blur-sm p-6 rounded-2xl border border-champagne-500/15"
            >
              <p className="font-serif italic text-lg sm:text-2xl text-ivory-100 font-light leading-relaxed">
                “May our story bloom forever.”
              </p>
            </motion.div>
          )}

          {/* SCENE 10 — THE WEDDING RINGS */}
          {scene.id === 10 && (
            <motion.div
              key="scene-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="max-w-xs sm:max-w-sm space-y-3 bg-forest-900/45 backdrop-blur-sm p-6 rounded-2xl border border-champagne-500/15"
            >
              <p className="font-serif italic text-xl sm:text-3xl text-ivory-100 font-light leading-relaxed gold-text-gradient">
                “Two lives. One love. Forever.”
              </p>
            </motion.div>
          )}

          {/* SCENE 11 — THE GRAND INVITATION SETTING */}
          {scene.id === 11 && (
            <motion.div
              key="scene-11"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.9 }}
              className="max-w-sm space-y-4 bg-forest-900/65 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-champagne-500/30 shadow-2xl"
            >
              <span className="text-[10px] tracking-[0.35em] uppercase text-gold-400 font-sans block">
                CORDIAL INVITATION
              </span>
              <p className="font-serif text-base sm:text-lg text-ivory-100 font-light leading-relaxed">
                “Together with their families, Adam and Jamie joyfully invite you to celebrate their wedding day.”
              </p>
              <div className="w-12 h-[1px] bg-gold-400/40 mx-auto" />
              <p className="font-sans text-xs sm:text-sm text-champagne-200/90 font-light leading-relaxed">
                Your presence will make their special day even more memorable.
              </p>
            </motion.div>
          )}

          {/* SCENE 12 — THE FINAL FAIRYTALE REVEAL */}
          {scene.id === 12 && (
            <motion.div
              key="scene-12"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.0 }}
              className="max-w-md w-full space-y-4 bg-forest-900/75 backdrop-blur-lg p-6 sm:p-8 rounded-3xl border border-champagne-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
            >
              <span className="text-[10px] tracking-[0.4em] uppercase text-gold-400 font-sans block">
                FAIRYTALE FINALE
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl font-light text-ivory-50 tracking-[0.06em] gold-text-gradient">
                ADAM WILLIAMS &amp; JAMIE ANDERSON
              </h2>

              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto" />

              <div className="space-y-1 font-sans text-xs sm:text-sm text-champagne-100 font-light">
                <p className="font-medium text-ivory-100">Saturday, 20 June 2027 • 4:30 PM</p>
                <p className="text-champagne-200">The Grand Rose Estate</p>
                <p className="text-[11px] text-champagne-300/80">Beverly Hills, California</p>
              </div>

              <div className="py-1">
                <p className="font-script text-2xl sm:text-3xl text-blush-200">
                  With love, Adam &amp; Jamie.
                </p>
                <p className="font-sans text-xs text-champagne-300/90 font-light tracking-wide mt-1">
                  We cannot wait to celebrate with you.
                </p>
              </div>

              <div className="pt-2 pb-1 border-t border-champagne-500/20 text-xs text-champagne-200/90 space-y-1">
                <p className="font-medium text-gold-300 tracking-wider uppercase text-[11px]">
                  Kindly RSVP by 1 June 2027
                </p>
                <p className="text-[11px] text-champagne-300/80">
                  {WEDDING_DETAILS.rsvpContact} • {WEDDING_DETAILS.rsvpEmail}
                </p>
              </div>

              {/* Action Buttons: RSVP & Download Film */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5 pointer-events-auto">
                {onOpenRsvp && (
                  <button
                    onClick={onOpenRsvp}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-forest-900 font-sans font-medium text-xs tracking-wider uppercase shadow-lg shadow-gold-500/20 transition-all active:scale-95 cursor-pointer"
                  >
                    Confirm Attendance
                  </button>
                )}
                {onOpenDownload && (
                  <button
                    onClick={onOpenDownload}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-forest-800/80 hover:bg-forest-700/80 border border-champagne-500/40 text-champagne-200 font-sans font-medium text-xs tracking-wider uppercase transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <span>Watch Remotion Film</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Subtle Indicator */}
      <div className="flex flex-col items-center justify-center text-center">
        {scene.id === 1 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.9, 0.3], y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="flex flex-col items-center gap-1.5"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-champagne-300 font-sans font-light">
              Scroll to Discover
            </span>
            <div className="w-4 h-7 rounded-full border border-champagne-400/50 flex items-start justify-center p-1">
              <div className="w-1 h-1.5 rounded-full bg-gold-400 animate-bounce" />
            </div>
          </motion.div>
        ) : (
          <div className="text-[9px] tracking-[0.25em] uppercase text-champagne-400/50 font-sans font-light">
            Enchanted Garden • {scene.name}
          </div>
        )}
      </div>
    </div>
  );
};
