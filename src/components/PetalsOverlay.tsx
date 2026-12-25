import React, { useMemo } from 'react';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  rotation: number;
  sway: number;
}

export const PetalsOverlay: React.FC = () => {
  const petals: Petal[] = useMemo(() => {
    const colors = [
      'rgba(255, 230, 235, 0.45)', // Soft blush
      'rgba(255, 245, 238, 0.40)', // Ivory white
      'rgba(245, 215, 225, 0.50)', // Rose petal
      'rgba(243, 229, 171, 0.35)', // Champagne gold dust
    ];

    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 8,
      size: 10 + Math.random() * 14,
      color: colors[i % colors.length],
      rotation: Math.random() * 360,
      sway: 15 + Math.random() * 30,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute top-[-40px] pointer-events-none animate-float-petal"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          <svg
            width={p.size}
            height={p.size * 1.3}
            viewBox="0 0 24 32"
            fill="none"
            style={{
              transform: `rotate(${p.rotation}deg)`,
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25))',
            }}
          >
            {/* Organic curved petal shape */}
            <path
              d="M12 0C6 8 0 16 0 24C0 28.4 5.4 32 12 32C18.6 32 24 28.4 24 24C24 16 18 8 12 0Z"
              fill={p.color}
            />
          </svg>
        </div>
      ))}
    </div>
  );
};
