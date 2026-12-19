import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

interface KineticTextProps {
  brandTitle: string;
  tagline: string;
  accentColor: string;
}

export const KineticText: React.FC<KineticTextProps> = ({
  brandTitle,
  tagline,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = brandTitle.trim().split(/\s+/);

  const lineWidth = interpolate(frame, [82, 120], [0, 460], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const taglineSpring = spring({
    frame: frame - 92,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 868,
        left: 64,
        right: 64,
        height: 162,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
        {words.map((word, idx) => {
          const wordSpring = spring({
            frame: frame - (64 + idx * 8),
            fps,
            config: { damping: 12, stiffness: 125, mass: 0.9 },
          });

          return (
            <span
              key={`${word}-${idx}`}
              style={{
                display: 'inline-block',
                fontFamily: FONTS.display,
                fontSize: 54,
                fontWeight: 700,
                letterSpacing: 4,
                opacity: interpolate(wordSpring, [0, 0.6], [0, 1], { extrapolateRight: 'clamp' }),
                transform: `translateY(${interpolate(wordSpring, [0, 1], [34, 0])}px) scale(${interpolate(
                  wordSpring,
                  [0, 1],
                  [0.9, 1]
                )})`,
                background: `linear-gradient(90deg, #EAECEF 0%, #FFE59E 48%, ${accentColor} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 6px 18px rgba(0, 0, 0, 0.75))',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>

      <div
        style={{
          width: lineWidth,
          height: 2,
          marginTop: 14,
          marginBottom: 14,
          background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)`,
          boxShadow: `0 0 12px ${accentColor}`,
        }}
      />

      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 21,
          fontWeight: 700,
          letterSpacing: 6,
          color: '#E6D4AE',
          textAlign: 'center',
          opacity: interpolate(taglineSpring, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(taglineSpring, [0, 1], [16, 0])}px)`,
        }}
      >
        {tagline}
      </div>
    </div>
  );
};
