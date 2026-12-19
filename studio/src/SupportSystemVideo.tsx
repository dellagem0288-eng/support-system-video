import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { zColor } from '@remotion/zod-types';
import { useFontGuardrail } from './fonts';
import { VirtualCamera } from './components/VirtualCamera';
import { EditorialBackdrop } from './components/EditorialBackdrop';
import { EditorialHudHeader } from './components/EditorialHudHeader';
import { OrbitalVectorPaths } from './components/OrbitalVectorPaths';
import { KineticText } from './components/KineticText';
import { SystemTerminalCard } from './components/SystemTerminalCard';
import { MetricsCounterRow } from './components/MetricsCounterRow';
import { AudioReactiveSpectrum } from './components/AudioReactiveSpectrum';
import { KaraokeCaptionBar } from './components/KaraokeCaptionBar';
import { SafeZoneOverlay } from './components/SafeZoneOverlay';
import { SpinningCoinWatermark } from './components/SpinningCoinWatermark';
import { SoundTrack } from './components/SoundTrack';

export const supportSystemSchema = z.object({
  logoFileName: z.string(),
  brandTitle: z.string(),
  tagline: z.string(),
  accentColor: zColor(),
  enableAudio: z.boolean(),
  masterVolume: z.number().min(0).max(1).step(0.05),
  showCoinWatermark: z.boolean(),
  showSafeZoneGuide: z.boolean(),
});

export type SupportSystemProps = z.infer<typeof supportSystemSchema>;

export const SupportSystemVideo: React.FC<SupportSystemProps> = ({
  logoFileName,
  brandTitle,
  tagline,
  accentColor,
  enableAudio,
  masterVolume,
  showCoinWatermark,
  showSafeZoneGuide,
}) => {
  useFontGuardrail();
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const masterFadeOut = interpolate(
    frame,
    [durationInFrames - 26, durationInFrames - 1],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      <SoundTrack enableAudio={enableAudio} masterVolume={masterVolume} />

      <AbsoluteFill style={{ opacity: masterFadeOut }}>
        <EditorialBackdrop accentColor={accentColor} />

        <VirtualCamera>
          <EditorialHudHeader accentColor={accentColor} />
          <OrbitalVectorPaths logoFileName={logoFileName} accentColor={accentColor} />
          <KineticText brandTitle={brandTitle} tagline={tagline} accentColor={accentColor} />
          <SystemTerminalCard accentColor={accentColor} />
          <MetricsCounterRow accentColor={accentColor} />
          <AudioReactiveSpectrum accentColor={accentColor} />
        </VirtualCamera>

        <KaraokeCaptionBar accentColor={accentColor} />
        <SpinningCoinWatermark visible={showCoinWatermark} />
        <SafeZoneOverlay visible={showSafeZoneGuide} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
