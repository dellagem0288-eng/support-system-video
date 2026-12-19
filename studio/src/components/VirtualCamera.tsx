import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

interface VirtualCameraProps {
  children: React.ReactNode;
}

export const VirtualCamera: React.FC<VirtualCameraProps> = ({ children }) => {
  const frame = useCurrentFrame();

  const scale = interpolate(
    frame,
    [0, 65, 115, 265, 315, 450],
    [1.08, 1.0, 1.0, 1.018, 1.0, 1.0],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const translateY = interpolate(
    frame,
    [0, 65, 120, 265, 320],
    [35, 0, -8, -12, 0],
    {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const subtleRoll = Math.sin(frame / 75) * 0.25;

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale}) translateY(${translateY}px) rotate(${subtleRoll}deg)`,
        transformOrigin: '50% 42%',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
