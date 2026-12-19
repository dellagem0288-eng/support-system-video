import React from 'react';
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';

interface OrbitalVectorPathsProps {
  logoFileName: string;
  accentColor: string;
}

const OUTER_ARC_PATH = 'M 270, 16 A 254,254 0 1,1 269.9, 16';
const INNER_ARC_PATH = 'M 270, 34 A 236,236 0 1,0 270.1, 34';

export const OrbitalVectorPaths: React.FC<OrbitalVectorPathsProps> = ({
  logoFileName,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pathProgress = interpolate(frame, [5, 78], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const outerEvolution = evolvePath(pathProgress, OUTER_ARC_PATH);
  const innerEvolution = evolvePath(Math.max(0, pathProgress - 0.08) / 0.92, INNER_ARC_PATH);
  const orbitSpin = interpolate(frame, [0, 450], [0, 105]);

  const logoSpring = spring({
    frame: frame - 28,
    fps,
    config: { damping: 14, stiffness: 95, mass: 1.05 },
  });

  const logoOpacity = interpolate(frame, [28, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sheen1 = interpolate(frame, [85, 140], [-130, 130], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sheen2 = interpolate(frame, [335, 390], [-130, 130], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeSheen = frame < 240 ? sheen1 : sheen2;

  const floatY = Math.sin(frame / 24) * 5;
  const glowRadius = 32 + Math.sin(frame / 18) * 10;

  return (
    <div
      style={{
        position: 'absolute',
        top: 308,
        left: 0,
        right: 0,
        height: 540,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translateY(${floatY}px)`,
      }}
    >
      <svg
        width={540}
        height={540}
        viewBox="0 0 540 540"
        style={{ position: 'absolute', transform: `rotate(${orbitSpin}deg)` }}
      >
        <defs>
          <linearGradient id="ssGoldPath" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="50%" stopColor={accentColor} />
            <stop offset="100%" stopColor="#9C6510" />
          </linearGradient>
        </defs>
        <path
          d={OUTER_ARC_PATH}
          fill="none"
          stroke="url(#ssGoldPath)"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeDasharray={outerEvolution.strokeDasharray}
          strokeDashoffset={outerEvolution.strokeDashoffset}
          opacity={0.85}
        />
        <path
          d={INNER_ARC_PATH}
          fill="none"
          stroke="url(#ssGoldPath)"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeDasharray={innerEvolution.strokeDasharray}
          strokeDashoffset={innerEvolution.strokeDashoffset}
          opacity={0.5}
        />
      </svg>

      <div
        style={{
          width: 456,
          height: 456,
          borderRadius: '50%',
          overflow: 'hidden',
          position: 'relative',
          opacity: logoOpacity,
          transform: `scale(${interpolate(logoSpring, [0, 1], [0.74, 1])}) rotateY(${interpolate(
            logoSpring,
            [0, 1],
            [-16, 0]
          )}deg)`,
          boxShadow: `0 18px 50px rgba(0, 0, 0, 0.85), 0 0 ${glowRadius}px rgba(245, 185, 66, 0.42)`,
          border: `2px solid rgba(255, 210, 110, 0.6)`,
          backgroundColor: '#0A0A0D',
        }}
      >
        <Img
          src={staticFile(logoFileName)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.03)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(115deg, transparent 36%, rgba(255, 238, 180, 0.42) 50%, transparent 64%)',
            transform: `translateX(${activeSheen}%)`,
            mixBlendMode: 'screen',
          }}
        />
      </div>
    </div>
  );
};
