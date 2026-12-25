import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Audio,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { WEDDING_DETAILS } from '../weddingData';

// 12 Scene Durations in Frames (30 fps)
// 11 scenes * 120 frames (4s) + final scene 180 frames (6s) = 1500 frames (50 seconds)
const SCENE_DURATIONS = [
  120, // 1: The Enchanted Garden
  120, // 2: The Garden Gate
  120, // 3: The Magical Floral Arch
  120, // 4: The Flower Details
  120, // 5: The Floating Petals
  120, // 6: The Romantic Garden Fountain
  120, // 7: The Wedding Ceremony Aisle
  120, // 8: The Luxury Reception Table
  120, // 9: The Enchanted Tree
  120, // 10: The Wedding Rings
  120, // 11: The Grand Invitation Setting
  180, // 12: The Final Fairytale Reveal
];

const SCENE_VIDEOS = [
  'videos/scene-01-enchanted-garden.mp4',
  'videos/scene-02-garden-gate.mp4',
  'videos/scene-03-floral-arch.mp4',
  'videos/scene-04-flower-details.mp4',
  'videos/scene-05-floating-petals.mp4',
  'videos/scene-06-romantic-fountain.mp4',
  'videos/scene-07-ceremony-aisle.mp4',
  'videos/scene-08-luxury-reception.mp4',
  'videos/scene-09-enchanted-tree.mp4',
  'videos/scene-10-wedding-rings.mp4',
  'videos/scene-11-grand-invitation.mp4',
  'videos/scene-12-fairytale-reveal.mp4',
];

export const WeddingInvitationComp: React.FC = () => {
  let accumulatedFrames = 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#071009',
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      {/* Background Soundtrack with gentle opening fade in and natural closing fade out */}
      <Audio
        src={staticFile('audio/soundtrack.mp3')}
        volume={(frame) =>
          interpolate(frame, [0, 45, 1440, 1500], [0, 0.9, 0.9, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* 12 Choreographed Scenes in Sequence */}
      {SCENE_DURATIONS.map((duration, index) => {
        const from = accumulatedFrames;
        accumulatedFrames += duration;

        return (
          <Sequence key={index} from={from} durationInFrames={duration}>
            <SceneRenderer
              sceneIndex={index}
              duration={duration}
              videoSrc={SCENE_VIDEOS[index]}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

interface SceneRendererProps {
  sceneIndex: number;
  duration: number;
  videoSrc: string;
}

const SceneRenderer: React.FC<SceneRendererProps> = ({
  sceneIndex,
  duration,
  videoSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle camera push / hypermotion scale
  const scale = interpolate(frame, [0, duration], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Crossfade opacity
  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  // Text entrance spring animation
  const textProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const textTranslateY = interpolate(textProgress, [0, 1], [40, 0]);
  const textOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* Video Background */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
        }}
      >
        <OffthreadVideo
          src={staticFile(videoSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Cinematic Vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(7,16,9,0.1) 40%, rgba(7,16,9,0.75) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Frame border lines */}
      <AbsoluteFill
        style={{
          margin: 40,
          border: '1px solid rgba(197, 160, 89, 0.25)',
          borderRadius: 24,
          pointerEvents: 'none',
        }}
      />

      {/* Top subtle scene pill */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '8px 24px',
          borderRadius: 9999,
          backgroundColor: 'rgba(7, 16, 9, 0.65)',
          border: '1px solid rgba(197, 160, 89, 0.3)',
          color: '#FAF8EE',
          fontSize: 14,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          fontWeight: 300,
        }}
      >
        {String(sceneIndex + 1).padStart(2, '0')} / 12
      </div>

      {/* Scene Center Editorial Content */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 80px',
          opacity: textOpacity,
          transform: `translateY(${textTranslateY}px)`,
        }}
      >
        {/* Scene 1 — The Enchanted Garden */}
        {sceneIndex === 0 && (
          <div style={{ maxWidth: 800 }}>
            <p
              style={{
                fontFamily: "'Alex Brush', cursive",
                fontSize: 52,
                color: '#F8DFE2',
                marginBottom: 16,
              }}
            >
              Welcome to
            </p>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 84,
                fontWeight: 300,
                letterSpacing: '0.06em',
                color: '#FAF8EE',
                margin: 0,
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
              }}
            >
              An Enchanted Beginning
            </h1>
            <div
              style={{
                width: 120,
                height: 2,
                background:
                  'linear-gradient(to right, transparent, #D4AF37, transparent)',
                margin: '28px auto',
              }}
            />
            <p
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 24,
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: '#EFE4CD',
                margin: 0,
              }}
            >
              A Celebration of Love
            </p>
          </div>
        )}

        {/* Scene 2 — The Garden Gate */}
        {sceneIndex === 1 && (
          <div
            style={{
              maxWidth: 760,
              padding: '48px 56px',
              backgroundColor: 'rgba(7, 16, 9, 0.55)',
              borderRadius: 24,
              border: '1px solid rgba(197, 160, 89, 0.25)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 48,
                fontWeight: 300,
                lineHeight: 1.4,
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              “Some stories are written in the stars, others bloom in the garden.”
            </p>
          </div>
        )}

        {/* Scene 3 — The Magical Floral Arch */}
        {sceneIndex === 2 && (
          <div style={{ maxWidth: 800 }}>
            <p
              style={{
                fontSize: 22,
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: '#E4D1AC',
                fontWeight: 300,
                marginBottom: 24,
              }}
            >
              Together with their families
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 80,
                fontWeight: 300,
                letterSpacing: '0.05em',
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              Adam Williams
            </h2>
            <p
              style={{
                fontFamily: "'Alex Brush', cursive",
                fontSize: 64,
                color: '#D4AF37',
                margin: '12px 0',
              }}
            >
              &amp;
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 80,
                fontWeight: 300,
                letterSpacing: '0.05em',
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              Jamie Anderson
            </h2>
          </div>
        )}

        {/* Scene 4 — The Flower Details */}
        {sceneIndex === 3 && (
          <div
            style={{
              maxWidth: 720,
              padding: '48px 56px',
              backgroundColor: 'rgba(7, 16, 9, 0.55)',
              borderRadius: 24,
              border: '1px solid rgba(197, 160, 89, 0.25)',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 52,
                fontWeight: 300,
                lineHeight: 1.4,
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              “Two hearts. One beautiful journey.”
            </p>
          </div>
        )}

        {/* Scene 5 — The Floating Petals */}
        {sceneIndex === 4 && (
          <div
            style={{
              maxWidth: 760,
              padding: '48px 56px',
              backgroundColor: 'rgba(7, 16, 9, 0.55)',
              borderRadius: 24,
              border: '1px solid rgba(197, 160, 89, 0.25)',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 48,
                fontWeight: 300,
                lineHeight: 1.4,
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              “A love that grows more beautiful with every passing moment.”
            </p>
          </div>
        )}

        {/* Scene 6 — The Romantic Garden Fountain */}
        {sceneIndex === 5 && (
          <div
            style={{
              maxWidth: 760,
              padding: '48px 56px',
              backgroundColor: 'rgba(7, 16, 9, 0.55)',
              borderRadius: 24,
              border: '1px solid rgba(197, 160, 89, 0.25)',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 48,
                fontWeight: 300,
                lineHeight: 1.4,
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              “Join us as we celebrate a lifetime of love.”
            </p>
          </div>
        )}

        {/* Scene 7 — The Wedding Ceremony Aisle */}
        {sceneIndex === 6 && (
          <div
            style={{
              maxWidth: 820,
              padding: '56px 64px',
              backgroundColor: 'rgba(7, 16, 9, 0.75)',
              borderRadius: 32,
              border: '1px solid rgba(197, 160, 89, 0.35)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
            }}
          >
            <span
              style={{
                fontSize: 18,
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                color: '#D4AF37',
                display: 'block',
                marginBottom: 16,
              }}
            >
              THE SACRED VOWS
            </span>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 58,
                fontWeight: 300,
                letterSpacing: '0.08em',
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              THE WEDDING CEREMONY
            </h3>
            <div
              style={{
                width: 100,
                height: 2,
                backgroundColor: 'rgba(197, 160, 89, 0.5)',
                margin: '28px auto',
              }}
            />
            <div style={{ fontSize: 24, color: '#FAF8EE', lineHeight: 1.8 }}>
              <p style={{ margin: 0, fontWeight: 500 }}>
                Saturday, 20 June 2027 • 4:30 PM
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 32,
                  color: '#FAF8EE',
                  margin: '12px 0 4px',
                }}
              >
                The Grand Rose Estate
              </p>
              <p style={{ margin: 0, fontSize: 20, color: '#E4D1AC' }}>
                1200 Rosewood Avenue, Beverly Hills, California
              </p>
            </div>
          </div>
        )}

        {/* Scene 8 — The Luxury Reception Table */}
        {sceneIndex === 7 && (
          <div
            style={{
              maxWidth: 820,
              padding: '56px 64px',
              backgroundColor: 'rgba(7, 16, 9, 0.75)',
              borderRadius: 32,
              border: '1px solid rgba(197, 160, 89, 0.35)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
            }}
          >
            <span
              style={{
                fontSize: 18,
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                color: '#D4AF37',
                display: 'block',
                marginBottom: 16,
              }}
            >
              AN EVENING UNDER THE STARS
            </span>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 56,
                fontWeight: 300,
                letterSpacing: '0.08em',
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              THE CELEBRATION CONTINUES
            </h3>
            <div
              style={{
                width: 100,
                height: 2,
                backgroundColor: 'rgba(197, 160, 89, 0.5)',
                margin: '28px auto',
              }}
            />
            <div style={{ fontSize: 24, color: '#FAF8EE', lineHeight: 1.8 }}>
              <p style={{ margin: 0, fontWeight: 500 }}>
                Reception — 7:00 PM
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 32,
                  color: '#FAF8EE',
                  margin: '12px 0 8px',
                }}
              >
                The Grand Rose Ballroom
              </p>
              <p
                style={{
                  fontSize: 20,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#D4AF37',
                  margin: '16px 0 0',
                }}
              >
                Dress Code — Black Tie
              </p>
            </div>
          </div>
        )}

        {/* Scene 9 — The Enchanted Tree */}
        {sceneIndex === 8 && (
          <div
            style={{
              maxWidth: 760,
              padding: '48px 56px',
              backgroundColor: 'rgba(7, 16, 9, 0.55)',
              borderRadius: 24,
              border: '1px solid rgba(197, 160, 89, 0.25)',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 52,
                fontWeight: 300,
                lineHeight: 1.4,
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              “May our story bloom forever.”
            </p>
          </div>
        )}

        {/* Scene 10 — The Wedding Rings */}
        {sceneIndex === 9 && (
          <div
            style={{
              maxWidth: 760,
              padding: '48px 56px',
              backgroundColor: 'rgba(7, 16, 9, 0.55)',
              borderRadius: 24,
              border: '1px solid rgba(197, 160, 89, 0.25)',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 56,
                fontWeight: 300,
                lineHeight: 1.4,
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              “Two lives. One love. Forever.”
            </p>
          </div>
        )}

        {/* Scene 11 — The Grand Invitation Setting */}
        {sceneIndex === 10 && (
          <div
            style={{
              maxWidth: 820,
              padding: '56px 64px',
              backgroundColor: 'rgba(7, 16, 9, 0.75)',
              borderRadius: 32,
              border: '1px solid rgba(197, 160, 89, 0.35)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
            }}
          >
            <span
              style={{
                fontSize: 18,
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                color: '#D4AF37',
                display: 'block',
                marginBottom: 20,
              }}
            >
              CORDIAL INVITATION
            </span>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 38,
                fontWeight: 300,
                lineHeight: 1.5,
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              “Together with their families, Adam and Jamie joyfully invite you
              to celebrate their wedding day.”
            </p>
            <div
              style={{
                width: 100,
                height: 2,
                backgroundColor: 'rgba(197, 160, 89, 0.5)',
                margin: '28px auto',
              }}
            />
            <p
              style={{
                fontSize: 24,
                color: '#E4D1AC',
                fontWeight: 300,
                margin: 0,
              }}
            >
              Your presence will make their special day even more memorable.
            </p>
          </div>
        )}

        {/* Scene 12 — The Final Fairytale Reveal */}
        {sceneIndex === 11 && (
          <div
            style={{
              maxWidth: 840,
              padding: '56px 64px',
              backgroundColor: 'rgba(7, 16, 9, 0.85)',
              borderRadius: 36,
              border: '1px solid rgba(197, 160, 89, 0.45)',
              boxShadow: '0 30px 80px rgba(0,0,0,0.95)',
            }}
          >
            <span
              style={{
                fontSize: 18,
                letterSpacing: '0.45em',
                textTransform: 'uppercase',
                color: '#D4AF37',
                display: 'block',
                marginBottom: 16,
              }}
            >
              FAIRYTALE FINALE
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 60,
                fontWeight: 300,
                letterSpacing: '0.06em',
                color: '#FAF8EE',
                margin: 0,
              }}
            >
              ADAM WILLIAMS &amp; JAMIE ANDERSON
            </h2>

            <div
              style={{
                width: 120,
                height: 2,
                background:
                  'linear-gradient(to right, transparent, #D4AF37, transparent)',
                margin: '24px auto',
              }}
            />

            <div style={{ fontSize: 24, color: '#FAF8EE', lineHeight: 1.7 }}>
              <p style={{ margin: 0, fontWeight: 500 }}>
                Saturday, 20 June 2027 • 4:30 PM
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 32,
                  margin: '8px 0 2px',
                }}
              >
                The Grand Rose Estate
              </p>
              <p style={{ margin: 0, fontSize: 20, color: '#E4D1AC' }}>
                Beverly Hills, California
              </p>
            </div>

            <div style={{ margin: '24px 0' }}>
              <p
                style={{
                  fontFamily: "'Alex Brush', cursive",
                  fontSize: 48,
                  color: '#F8DFE2',
                  margin: 0,
                }}
              >
                With love, Adam &amp; Jamie.
              </p>
              <p
                style={{
                  fontSize: 20,
                  color: '#E4D1AC',
                  fontWeight: 300,
                  marginTop: 8,
                }}
              >
                We cannot wait to celebrate with you.
              </p>
            </div>

            <div
              style={{
                paddingTop: 16,
                borderTop: '1px solid rgba(197, 160, 89, 0.25)',
              }}
            >
              <p
                style={{
                  fontSize: 20,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#D4AF37',
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                Kindly RSVP by 1 June 2027
              </p>
              <p
                style={{
                  fontSize: 18,
                  color: '#E4D1AC',
                  marginTop: 6,
                }}
              >
                {WEDDING_DETAILS.rsvpContact} • {WEDDING_DETAILS.rsvpEmail}
              </p>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
