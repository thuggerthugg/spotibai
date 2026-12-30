export type ProviderId =
  | 'automatic'
  | 'spotify'
  | 'spotify-web'
  | 'yt-music'
  | 'apple-music'
  | 'soundcloud'
  | 'amazon-music';

export interface LyricLine {
  timeMs: number;
  text: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  provider: Exclude<ProviderId, 'automatic'>;
  artworkUrl?: string;
  previewOrStreamUrl?: string;
  backgroundVideoUrl?: string;
  lyrics?: LyricLine[];
}

export interface ProviderAdapter {
  id: Exclude<ProviderId, 'automatic'>;
  label: string;
  search(query: string): Promise<Track[]>;
  resolvePlayback(track: Track): Promise<{ mode: 'audio' | 'embed' | 'external'; src?: string }>;
}
