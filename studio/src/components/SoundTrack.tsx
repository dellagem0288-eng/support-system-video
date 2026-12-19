import React from 'react';
import { Audio, interpolate, Sequence, staticFile } from 'remotion';

interface SoundTrackProps {
  enableAudio: boolean;
  masterVolume: number;
}

export const SoundTrack: React.FC<SoundTrackProps> = ({ enableAudio, masterVolume }) => {
  if (!enableAudio) {
    return null;
  }

  return (
    <>
      <Audio
        src={staticFile('audio/bgm-drone.wav')}
        volume={(f) =>
          interpolate(f, [0, 30, 415, 450], [0, 0.55, 0.55, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }) * masterVolume
        }
      />
      <Sequence from={28} durationInFrames={65} name="SFX - Emblem Impact">
        <Audio src={staticFile('audio/impact-hit.wav')} volume={0.85 * masterVolume} />
      </Sequence>
      <Sequence from={85} durationInFrames={55} name="SFX - First Light Sweep">
        <Audio src={staticFile('audio/light-whoosh.wav')} volume={0.75 * masterVolume} />
      </Sequence>
      <Sequence from={181} durationInFrames={15} name="SFX - Cursor Click">
        <Audio src={staticFile('audio/ui-click.wav')} volume={0.8 * masterVolume} />
      </Sequence>
      <Sequence from={265} durationInFrames={60} name="SFX - KPI Metrics Chime">
        <Audio src={staticFile('audio/text-riser.wav')} volume={0.7 * masterVolume} />
      </Sequence>
      <Sequence from={335} durationInFrames={55} name="SFX - Second Light Sweep">
        <Audio src={staticFile('audio/light-whoosh.wav')} volume={0.55 * masterVolume} />
      </Sequence>
    </>
  );
};
