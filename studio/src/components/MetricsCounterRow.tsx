import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Activity, Layers, ShieldCheck } from 'lucide-react';
import { FONTS } from '../fonts';

interface MetricsCounterRowProps {
  accentColor: string;
}

export const MetricsCounterRow: React.FC<MetricsCounterRowProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 262) {
    return null;
  }

  const countProgress = interpolate(frame, [270, 335], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cards = [
    {
      icon: ShieldCheck,
      value: `${(99.9 * countProgress).toFixed(1)}%`,
      label: 'RELIABILITY',
    },
    {
      icon: Activity,
      value: `${Math.round(24 * countProgress)}/7`,
      label: 'ACTIVE SUPPORT',
    },
    {
      icon: Layers,
      value: `${Math.round(100 * countProgress)}%`,
      label: 'INTEGRATED',
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 1062,
        left: 64,
        right: 64,
        height: 262,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 20,
      }}
    >
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        const cardSpring = spring({
          frame: frame - (265 + idx * 7),
          fps,
          config: { damping: 13, stiffness: 115 },
        });

        return (
          <div
            key={card.label}
            style={{
              borderRadius: 22,
              backgroundColor: 'rgba(15, 15, 20, 0.88)',
              border: '1px solid rgba(245, 185, 66, 0.3)',
              padding: '24px 18px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              opacity: interpolate(cardSpring, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(cardSpring, [0, 1], [30, 0])}px)`,
              boxShadow: '0 16px 38px rgba(0, 0, 0, 0.65)',
            }}
          >
            <IconComponent size={34} color={accentColor} strokeWidth={2.2} />
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 42,
                fontWeight: 800,
                color: '#FFF6DC',
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: -0.5,
              }}
            >
              {card.value}
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: '#C8B68E',
                textAlign: 'center',
              }}
            >
              {card.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
