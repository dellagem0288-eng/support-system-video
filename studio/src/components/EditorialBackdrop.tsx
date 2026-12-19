import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from 'remotion';

interface EditorialBackdropProps {
  accentColor: string;
}

export const EditorialBackdrop: React.FC<EditorialBackdropProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const particles = useMemo(() => {
    return Array.from({ length: 26 }).map((_, i) => ({
      id: i,
      x: random(`ss-x-${i}`) * 100,
      y: random(`ss-y-${i}`) * 100,
      size: 2.5 + random(`ss-s-${i}`) * 5.5,
      speed: 10 + random(`ss-sp-${i}`) * 20,
      alpha: 0.16 + random(`ss-a-${i}`) * 0.45,
    }));
  }, []);

  const gridShiftY = (frame * 0.45) % 64;
  const ambientPulse = 0.2 + Math.sin(frame / 26) * 0.05;
  const introFade = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060609', opacity: introFade, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 210, 120, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 210, 120, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          backgroundPosition: `0px ${gridShiftY}px`,
          maskImage: 'radial-gradient(circle at 50% 42%, black 25%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 42%, black 25%, transparent 82%)',
        }}
      />

      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 36%, rgba(235, 168, 42, ${ambientPulse}) 0%, rgba(16, 13, 9, 0.85) 48%, #060609 82%)`,
        }}
      />

      {particles.map((p) => {
        const yPos = (p.y - (frame / durationInFrames) * p.speed + 100) % 100;
        const opacity = p.alpha * (0.65 + 0.35 * Math.sin(frame / 14 + p.id));
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${yPos}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: accentColor,
              opacity,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
