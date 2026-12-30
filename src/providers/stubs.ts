import type { ProviderAdapter, ProviderId } from './types';
import { localAdapter } from './local';

export const providerAdapters: Record<Exclude<ProviderId, 'automatic'>, ProviderAdapter> = {
  'spotify': { id: 'spotify', label: 'Spotify', async search() { return []; }, async resolvePlayback() { return { mode: 'external' }; } },
  'spotify-web': { id: 'spotify-web', label: 'Spotify Web Player', async search() { return []; }, async resolvePlayback() { return { mode: 'embed' }; } },
  'yt-music': { id: 'yt-music', label: 'YouTube Music', async search() { return []; }, async resolvePlayback() { return { mode: 'embed' }; } },
  'apple-music': { id: 'apple-music', label: 'Apple Music', async search() { return []; }, async resolvePlayback() { return { mode: 'embed' }; } },
  'soundcloud': localAdapter,
  'amazon-music': { id: 'amazon-music', label: 'Amazon Music', async search() { return []; }, async resolvePlayback() { return { mode: 'external' }; } },
};
