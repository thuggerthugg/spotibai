import type { LyricLine, ProviderAdapter, Track } from './types';

export function parseLrc(lrc: string): LyricLine[] {
  const lines: LyricLine[] = [];
  for (const raw of lrc.split(/\r?\n/)) {
    const match = raw.match(/\[(\d{2}):(\d{2})(?:\.(\d{1,3}))?\]\s*(.*)/);
    if (!match) continue;
    const mins = Number(match[1]);
    const secs = Number(match[2]);
    const ms = Number((match[3] ?? '0').padEnd(3, '0'));
    lines.push({ timeMs: mins * 60000 + secs * 1000 + ms, text: match[4] });
  }
  return lines.sort((a, b) => a.timeMs - b.timeMs);
}

export const localAdapter: ProviderAdapter = {
  id: 'soundcloud',
  label: 'Local / Demo',
  async search() {
    return [];
  },
  async resolvePlayback(track: Track) {
    return { mode: 'audio', src: track.previewOrStreamUrl };
  },
};
