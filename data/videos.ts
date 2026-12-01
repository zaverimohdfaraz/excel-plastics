/**
 * Short factory clips (MP4/H.264, muted, 5–10 s, ~540–720 px wide, under ~2 MB).
 * Put files in /public/videos/, list them here, and render with <LoopVideo />.
 * Empty until Excel Plastics' own factory videos are supplied.
 */
export interface FactoryVideo {
  src: string;
  poster: string;
  label: string;
}

export const videos: Record<string, FactoryVideo> = {};
