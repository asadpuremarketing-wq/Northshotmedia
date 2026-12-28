import { track } from './track';

/** Reports starts, quarter marks and completion of a video to analytics. */
export function trackVideo(v: HTMLVideoElement, title: string, category: string) {
  const info = { video_title: title, video_category: category };
  const reached = new Set<number>();
  v.addEventListener('play', () => track('video_start', info), { once: true });
  v.addEventListener('timeupdate', () => {
    for (const p of [25, 50, 75]) {
      if (!reached.has(p) && v.duration && (v.currentTime / v.duration) * 100 >= p) {
        reached.add(p);
        track('video_progress', { ...info, video_percent: p });
      }
    }
  });
  v.addEventListener('ended', () => track('video_complete', info), { once: true });
}
