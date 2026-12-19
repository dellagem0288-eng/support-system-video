import { useEffect, useState } from 'react';
import { continueRender, delayRender } from 'remotion';
import { loadFont as loadCinzel } from '@remotion/google-fonts/Cinzel';
import { loadFont as loadPlusJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

const cinzel = loadCinzel('normal', { weights: ['700'], subsets: ['latin'] });
const jakarta = loadPlusJakarta('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});
const jetbrains = loadJetBrainsMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

export const FONTS = {
  display: cinzel.fontFamily,
  sans: jakarta.fontFamily,
  mono: jetbrains.fontFamily,
};

export const useFontGuardrail = (): boolean => {
  const [handle] = useState(() => delayRender('Waiting for Google Fonts to lock'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.all([
      cinzel.waitUntilDone(),
      jakarta.waitUntilDone(),
      jetbrains.waitUntilDone(),
    ])
      .then(() => {
        setReady(true);
        continueRender(handle);
      })
      .catch((err) => {
        console.error(err);
        continueRender(handle);
      });
  }, [handle]);

  return ready;
};
