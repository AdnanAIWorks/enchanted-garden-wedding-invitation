import React, { useRef, useEffect } from 'react';
import { SCENES } from '../weddingData';
import { SceneTextOverlay } from './SceneTextOverlay';
import { PetalsOverlay } from './PetalsOverlay';

interface CinemaViewportProps {
  currentSceneIndex: number;
  sceneProgress: number; // 0 to 1
  isPlaying: boolean;
  onOpenRsvp?: () => void;
  onOpenDownload?: () => void;
}

export const CinemaViewport: React.FC<CinemaViewportProps> = ({
  currentSceneIndex,
  sceneProgress,
  isPlaying,
  onOpenRsvp,
  onOpenDownload,
}) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Synchronize playback of active video
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;

      if (idx === currentSceneIndex) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
      }
    });
  }, [currentSceneIndex, isPlaying]);

  return (
    <div className="relative w-full h-[100dvh] max-h-[100dvh] sm:h-auto sm:max-h-[880px] md:max-h-[920px] max-w-[480px] sm:aspect-[9/16] mx-auto sm:rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.92)] sm:border sm:border-champagne-500/35 bg-black">
      {/* Background Ambient Glow Behind Viewport (Desktop / Tablet) */}
      <div className="absolute -inset-6 bg-gradient-to-t from-forest-700/20 via-champagne-500/10 to-blush-300/10 pointer-events-none blur-2xl hidden sm:block" />

      {/* 12 Layered Video Elements for Seamless Crossfade */}
      {SCENES.map((scene, idx) => {
        const isActive = idx === currentSceneIndex;
        // Hypermotion camera zoom drift (scale from 1.0 to 1.045 smoothly)
        const scale = isActive ? 1 + sceneProgress * 0.045 : 1;

        return (
          <div
            key={scene.id}
            className="absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out pointer-events-none"
            style={{
              opacity: isActive ? 1 : 0,
              zIndex: isActive ? 10 : 1,
            }}
          >
            <video
              ref={(el) => (videoRefs.current[idx] = el)}
              src={scene.videoSrc}
              muted
              playsInline
              loop
              preload="auto"
              className="w-full h-full object-cover transition-transform duration-700 ease-out"
              style={{
                transform: `scale(${scale})`,
              }}
            />
          </div>
        );
      })}

      {/* Cinematic Vignette Overlay */}
      <div className="absolute inset-0 z-15 pointer-events-none cinematic-vignette" />

      {/* Floating Garden Petals Particle Overlay */}
      <PetalsOverlay />

      {/* Delicate Luxury Outer Frame Lines (Desktop / Tablet) */}
      <div className="hidden sm:block absolute inset-3 border border-champagne-500/20 rounded-2xl pointer-events-none z-20" />
      <div className="hidden sm:block absolute inset-4 border border-white/5 rounded-xl pointer-events-none z-20" />

      {/* Choreographed On-Screen Text Overlay */}
      <SceneTextOverlay
        currentSceneIndex={currentSceneIndex}
        sceneProgress={sceneProgress}
        onOpenRsvp={onOpenRsvp}
        onOpenDownload={onOpenDownload}
      />
    </div>
  );
};
