import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

interface SystemTerminalCardProps {
  accentColor: string;
}

const CMD_TEXT = 'support-system --deploy --shield=active';

export const SystemTerminalCard: React.FC<SystemTerminalCardProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 112 || frame > 266) {
    return null;
  }

  const enter = spring({ frame: frame - 115, fps, config: { damping: 14, stiffness: 115 } });
  const exitOpacity = interpolate(frame, [246, 264], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const typedCount = Math.floor(
    interpolate(frame, [126, 168], [0, CMD_TEXT.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isActivated = frame >= 182;

  const cursorX = interpolate(frame, [155, 180], [260, 745], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [155, 180], [220, 178], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorScale =
    frame >= 180 && frame <= 188
      ? interpolate(frame, [180, 184, 188], [1, 0.82, 1])
      : 1;

  const rippleProgress = interpolate(frame, [182, 206], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 1058,
        left: 64,
        right: 64,
        height: 270,
        borderRadius: 24,
        backgroundColor: 'rgba(14, 15, 20, 0.9)',
        border: '1px solid rgba(245, 185, 66, 0.32)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.75)',
        padding: '22px 28px',
        opacity: interpolate(enter, [0, 1], [0, 1]) * exitOpacity,
        transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px)`,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 16,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div style={{ display: 'flex', gap: 9 }}>
          <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
          <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
          <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#27C93F' }} />
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 15, color: '#9CA3AF' }}>
          core-cluster://support-system
        </span>
      </div>

      <div style={{ marginTop: 20, fontFamily: FONTS.mono, fontSize: 21, lineHeight: 1.65 }}>
        <div style={{ color: '#E5E7EB' }}>
          <span style={{ color: accentColor }}>$ </span>
          {CMD_TEXT.slice(0, typedCount)}
          {frame < 175 && frame % 12 < 6 ? (
            <span style={{ backgroundColor: accentColor, color: '#000' }}>&nbsp;</span>
          ) : null}
        </div>

        {frame >= 170 && (
          <div
            style={{
              marginTop: 8,
              color: '#A7F3D0',
              fontSize: 19,
              opacity: interpolate(frame, [170, 180], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            ✓ All ecosystem nodes synchronized & verified
          </div>
        )}
      </div>

      <div
        style={{
          position: 'absolute',
          right: 28,
          bottom: 24,
          padding: '10px 22px',
          borderRadius: 999,
          fontFamily: FONTS.sans,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: 1.2,
          backgroundColor: isActivated ? accentColor : 'rgba(255, 255, 255, 0.08)',
          color: isActivated ? '#09090B' : '#D1D5DB',
          boxShadow: isActivated ? `0 0 22px ${accentColor}` : 'none',
        }}
      >
        {isActivated ? '● ECOSYSTEM VERIFIED' : 'VERIFY NODE'}
      </div>

      {frame >= 182 && frame <= 208 && (
        <div
          style={{
            position: 'absolute',
            left: 745 - 36,
            top: 178 - 36,
            width: 72,
            height: 72,
            borderRadius: '50%',
            border: `2.5px solid ${accentColor}`,
            transform: `scale(${interpolate(rippleProgress, [0, 1], [0.3, 1.9])})`,
            opacity: 1 - rippleProgress,
            pointerEvents: 'none',
          }}
        />
      )}

      {frame >= 152 && frame <= 225 && (
        <svg
          width={34}
          height={34}
          viewBox="0 0 24 24"
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            transform: `scale(${cursorScale})`,
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.8))',
            pointerEvents: 'none',
          }}
        >
          <path
            d="M4 3L11.5 20.5L14.2 13.8L21 11.2L4 3Z"
            fill="#FFFFFF"
            stroke="#09090B"
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
};
