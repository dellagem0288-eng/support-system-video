import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { createTikTokStyleCaptions, type Caption } from '@remotion/captions';
import { FONTS } from '../fonts';

interface KaraokeCaptionBarProps {
  accentColor: string;
}

const CAPTION_TOKENS: Caption[] = [
  { text: 'Membangun', startMs: 1200, endMs: 1950, timestampMs: 1200, confidence: 1 },
  { text: ' ekosistem', startMs: 1950, endMs: 2750, timestampMs: 1950, confidence: 1 },
  { text: ' Support', startMs: 2750, endMs: 3400, timestampMs: 2750, confidence: 1 },
  { text: ' System', startMs: 3400, endMs: 4150, timestampMs: 3400, confidence: 1 },
  { text: ' yang', startMs: 4300, endMs: 4750, timestampMs: 4300, confidence: 1 },
  { text: ' solid,', startMs: 4750, endMs: 5600, timestampMs: 4750, confidence: 1 },
  { text: ' terverifikasi,', startMs: 5600, endMs: 6800, timestampMs: 5600, confidence: 1 },
  { text: ' dan', startMs: 6800, endMs: 7300, timestampMs: 6800, confidence: 1 },
  { text: ' responsif.', startMs: 7300, endMs: 8500, timestampMs: 7300, confidence: 1 },
  { text: ' Terintegrasi', startMs: 8900, endMs: 9950, timestampMs: 8900, confidence: 1 },
  { text: ' penuh', startMs: 9950, endMs: 10650, timestampMs: 9950, confidence: 1 },
  { text: ' untuk', startMs: 10650, endMs: 11250, timestampMs: 10650, confidence: 1 },
  { text: ' keandalan', startMs: 11250, endMs: 12350, timestampMs: 11250, confidence: 1 },
  { text: ' setiap', startMs: 12350, endMs: 13100, timestampMs: 12350, confidence: 1 },
  { text: ' saat.', startMs: 13100, endMs: 14100, timestampMs: 13100, confidence: 1 },
];

export const KaraokeCaptionBar: React.FC<KaraokeCaptionBarProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const { pages } = useMemo(() => {
    return createTikTokStyleCaptions({
      captions: CAPTION_TOKENS,
      combineTokensWithinMilliseconds: 2600,
    });
  }, []);

  const activePageIndex = pages.findIndex((page, idx) => {
    const lastTokenEnd = page.tokens[page.tokens.length - 1]?.toMs ?? page.startMs + 2000;
    const nextStart = pages[idx + 1]?.startMs ?? lastTokenEnd + 200;
    return currentTimeMs >= page.startMs && currentTimeMs < Math.min(nextStart, lastTokenEnd + 250);
  });

  if (activePageIndex === -1) {
    return null;
  }

  const activePage = pages[activePageIndex];
  const pageAgeMs = currentTimeMs - activePage.startMs;

  return (
    <div
      style={{
        position: 'absolute',
        top: 1458,
        left: 72,
        right: 72,
        height: 112,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: interpolate(pageAgeMs, [0, 140], [0, 1], { extrapolateRight: 'clamp' }),
      }}
    >
      <div
        style={{
          padding: '16px 28px',
          borderRadius: 20,
          backgroundColor: 'rgba(10, 10, 14, 0.82)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center',
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.65)',
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isCurrentWord = currentTimeMs >= token.fromMs && currentTimeMs < token.toMs;
          const isSpoken = currentTimeMs >= token.toMs;

          return (
            <span
              key={`${token.text}-${idx}`}
              style={{
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                color: isCurrentWord ? '#09090B' : isSpoken ? '#FFFFFF' : 'rgba(255,255,255,0.58)',
                backgroundColor: isCurrentWord ? accentColor : 'transparent',
                padding: isCurrentWord ? '3px 10px' : '3px 2px',
                borderRadius: 10,
                marginInline: 1,
                display: 'inline-block',
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
