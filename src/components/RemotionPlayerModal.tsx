import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Film, Sparkles } from 'lucide-react';
import { Player } from '@remotion/player';
import { WeddingInvitationComp } from '../remotion/WeddingInvitationComp';

interface RemotionPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RemotionPlayerModal: React.FC<RemotionPlayerModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-sm sm:max-w-md max-h-[95vh] flex flex-col rounded-3xl bg-forest-900 border border-champagne-500/35 overflow-hidden text-ivory-100 shadow-[0_25px_80px_rgba(0,0,0,0.95)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-champagne-500/20 bg-forest-900/90">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-gold-400" />
                <span className="font-serif text-base sm:text-lg text-ivory-50 gold-text-gradient font-light">
                  Remotion 1080×1920 Video
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-champagne-300 hover:text-white hover:bg-forest-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Container */}
            <div className="relative flex-1 bg-black aspect-[9/16] max-h-[65vh] w-full mx-auto overflow-hidden">
              <Player
                component={WeddingInvitationComp}
                durationInFrames={1500} // 50s at 30 fps (12 scenes)
                fps={30}
                compositionWidth={1080}
                compositionHeight={1920}
                style={{
                  width: '100%',
                  height: '100%',
                }}
                controls
                autoPlay
                loop
              />
            </div>

            {/* Footer with Download Button */}
            <div className="p-4 sm:p-5 border-t border-champagne-500/20 bg-forest-900/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="text-[11px] text-champagne-300/80 font-light flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                <span>Rendered with Remotion • H.264 MP4</span>
              </div>

              <a
                href="/video/enchanted-garden-wedding-invitation.mp4"
                download="adam-and-jamie-enchanted-garden-wedding.mp4"
                className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-forest-900 font-sans font-semibold text-xs tracking-wider uppercase shadow-md shadow-gold-500/25 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download MP4 Film</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
