import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

interface EditorialHudHeaderProps {
  accentColor: string;
}

export const EditorialHudHeader: React.FC<EditorialHudHeaderProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 10, fps, config: { damping: 16, stiffness: 120 } });
  const activeStep = frame < 115 ? 0 : frame < 265 ? 1 : 2;
  const labels = ['01 / REVEAL', '02 / CORE ENGINE', '03 / RELIABILITY'];

  return (
    <div
      style={{
        position: 'absolute',
        top: 232,
        left: 64,
        right: 64,
        height: 52,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 18px',
          borderRadius: 999,
          backgroundColor: 'rgba(18, 16, 12, 0.78)',
          border: '1px solid rgba(245, 185, 66, 0.35)',
        }}
      >
        <div
          style={{
            width: 9,
            height: 9,
            borderRadius: '50%',
            backgroundColor: accentColor,
            boxShadow: `0 0 10px ${accentColor}`,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: '#F6E3B4',
          }}
        >
          {labels[activeStep]}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {[0, 1, 2].map((idx) => {
          const isActive = idx === activeStep;
          return (
            <div
              key={idx}
              style={{
                width: isActive ? 28 : 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: isActive ? accentColor : 'rgba(255, 255, 255, 0.22)',
                boxShadow: isActive ? `0 0 10px ${accentColor}` : 'none',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
