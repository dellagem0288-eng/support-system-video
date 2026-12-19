import React from 'react';
import { Composition } from 'remotion';
import { SupportSystemVideo, supportSystemSchema } from './SupportSystemVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SupportSystem916"
      component={SupportSystemVideo}
      schema={supportSystemSchema}
      durationInFrames={450}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        logoFileName: 'logo.jpg',
        brandTitle: 'SUPPORT SYSTEM',
        tagline: 'SOLID • RELIABLE • INTEGRATED',
        accentColor: '#F5B942',
        enableAudio: true,
        masterVolume: 0.9,
        showCoinWatermark: false,
        showSafeZoneGuide: false,
      }}
    />
  );
};
