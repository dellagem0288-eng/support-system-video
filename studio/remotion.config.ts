import fs from 'node:fs';
import os from 'node:os';
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setCodec('h264');

// 1. Jika dijalankan di Termux Debian ARM64 (Android)
if (fs.existsSync('/usr/local/bin/chromium-android')) {
  Config.setBrowserExecutable('/usr/local/bin/chromium-android');
  Config.setConcurrency(1);
} else if (!process.env.GITHUB_ACTIONS && os.cpus().length <= 4) {
  // 2. Profil ramah laptop lokal (mis. Core i3-6006U 2C/4T + 8GB RAM sesuai AGENTS.md)
  Config.setConcurrency(2);
}
