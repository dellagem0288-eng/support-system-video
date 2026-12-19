import React from 'react';
import { staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useAudioData, visualizeAudio } from '@remotion/media-utils';

interface AudioReactiveSpectrumProps {
  accentColor: string;
}

export const AudioReactiveSpectrum: React.FC<AudioReactiveSpectrumProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(staticFile('audio/bgm-drone.wav'));

  if (!audioData) {
    return null;
  }

  const rawBins = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples: 32,
    smoothing: true,
  });

  const half = rawBins.slice(0, 12);
  const mirrored = [...half.slice().reverse(), ...half];

  return (
    <div
      style={{
        position: 'absolute',
        top: 1362,
        left: 140,
        right: 140,
        height: 68,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
      }}
    >
      {mirrored.map((amp, i) => {
        const barHeight = Math.max(8, Math.min(64, Math.pow(amp, 0.65) * 145));
        return (
          <div
            key={i}
            style={{
              width: 8,
              height: barHeight,
              borderRadius: 999,
              background: `linear-gradient(180deg, #FFF0B8 0%, ${accentColor} 100%)`,
              opacity: 0.45 + Math.min(0.55, amp * 2.2),
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
        );
      })}
    </div>
  );
};
