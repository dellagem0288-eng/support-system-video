import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface SpinningCoinWatermarkProps {
  visible?: boolean;
  logoFileName?: string;
  size?: number;
}

/**
 * Watermark wajib GRAVITY Video Studio ("Support System" 3D Gold Coin berputar pelan & konsisten)
 * Berada di pojok kanan atas di bawah batas Safe-Zone UI (top: 230px pada 9:16, atau proporsional).
 */
export const SpinningCoinWatermark: React.FC<SpinningCoinWatermarkProps> = ({
  visible = true,
  logoFileName = 'branding/support_system_coin.jpg',
  size = 74,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) {
    return null;
  }

  const enter = spring({
    frame: frame - 15,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  // Putaran koin 3D pelan & konsisten (1 putaran penuh tiap 150 frame / 5 detik @ 30fps)
  const angleDeg = (frame * 360) / 150;
  const edgeHighlight = 0.45 + 0.35 * Math.abs(Math.sin((angleDeg * Math.PI) / 180));

  return (
    <div
      style={{
        position: 'absolute',
        top: 148,
        right: 56,
        width: size,
        height: size,
        perspective: 600,
        opacity: interpolate(enter, [0, 1], [0, 0.92]),
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          overflow: 'hidden',
          transform: `rotateY(${angleDeg}deg)`,
          border: `2px solid rgba(245, 185, 66, ${edgeHighlight})`,
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.7), 0 0 14px rgba(245, 185, 66, 0.35)',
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
      </div>
    </div>
  );
};
