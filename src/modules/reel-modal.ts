export function initReelModal(videoUrl?: string): void {
  const vid = document.getElementById('reel-video') as HTMLVideoElement | null;
  const src = document.getElementById('reel-video-src') as HTMLSourceElement | null;
  if (vid && src && videoUrl) {
    src.src = videoUrl;
    vid.load();
  }
}

export function openReelModal(): void {
  const modal = document.getElementById('reel-modal');
  const vid = document.getElementById('reel-video') as HTMLVideoElement | null;
  if (modal) {
    modal.classList.replace('hidden', 'flex');
  }
  vid?.play().catch(() => {});
}

export function closeReelModal(): void {
  const modal = document.getElementById('reel-modal');
  const vid = document.getElementById('reel-video') as HTMLVideoElement | null;
  if (modal) {
    modal.classList.replace('flex', 'hidden');
  }
  vid?.pause();
}
