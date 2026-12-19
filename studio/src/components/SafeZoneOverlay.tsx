import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONTS } from '../fonts';

interface SafeZoneOverlayProps {
  visible: boolean;
}

export const SafeZoneOverlay: React.FC<SafeZoneOverlayProps> = ({ visible }) => {
  if (!visible) {
    return null;
  }

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', fontFamily: FONTS.mono, fontSize: 18 }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 220,
          backgroundColor: 'rgba(239, 68, 68, 0.16)',
          borderBottom: '2px dashed #EF4444',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: 10,
          color: '#FCA5A5',
        }}
      >
        UNSAFE TOP UI ZONE (220px)
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 320,
          backgroundColor: 'rgba(239, 68, 68, 0.16)',
          borderTop: '2px dashed #EF4444',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: 10,
          color: '#FCA5A5',
        }}
      >
        UNSAFE BOTTOM CAPTION / UI ZONE (320px)
      </div>
    </AbsoluteFill>
  );
};
