import { useEffect, useRef, useState } from "react";
import manifest from "~/data/videos.json";

/**
 * A timelapse or other short, silent clip shown like a photo: it plays on a
 * loop by itself, without controls, once it scrolls into view.
 *
 * Videos are converted by scripts/optimize_videos.py into
 * /video/<key>-1280.mp4 and /video/<key>-1920.mp4 (the number is the longest
 * edge), each with a first-frame poster /video/<key>-<size>.webp.
 * app/data/videos.json lists, per key, the real pixel width of each version.
 *
 * A key is the video's path without extension, e.g. "travel/indonesia/rinjani".
 */
type Entry = { w: number; h: number; d: number; v: Record<string, number> };
const videos = manifest as Record<string, Entry>;

type Props = {
  /** Video key: path under public/video without size or extension. */
  src: string;
  /** What the clip shows, for screen readers (like a photo's alt text). */
  alt: string;
  /** The first thing on a page: show the poster and load straight away. */
  priority?: boolean;
  /** Classes for the video itself, e.g. "w-full rounded-lg". */
  className?: string;
  /** Classes for the wrapper that holds the video and its pause button. */
  wrapperClassName?: string;
};

function urls(key: string, entry: Entry | undefined, displayWidth: number) {
  const labels = Object.keys(entry?.v ?? { 1920: 0 }).map(Number).sort((a, b) => a - b);
  // The smallest version that is still sharp at this width on this screen.
  const label =
    labels.find((l) => (entry?.v[l] ?? l) >= displayWidth) ?? labels[labels.length - 1];
  return { video: `/video/${key}-${label}.mp4`, poster: `/video/${key}-${label}.webp` };
}

export default function AnimatedPhoto({
  src,
  alt,
  priority = false,
  className = "w-full h-auto",
  wrapperClassName = "",
}: Props) {
  const entry = videos[src];
  if (!entry && typeof console !== "undefined") {
    console.warn(`Video "${src}" is not in app/data/videos.json. Run scripts/optimize_videos.py.`);
  }
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  // Pressing pause is a choice to stop the motion: don't restart on scroll.
  const userPaused = useRef(false);
  // On the server, and before the clip comes near the screen, nothing is
  // downloaded. A priority clip gets its poster right away.
  const [poster, setPoster] = useState(priority ? urls(src, entry, 1280).poster : undefined);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React does not reliably set `muted` before the first play, and browsers
    // only autoplay muted videos.
    video.muted = true;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      userPaused.current = true;
      setPaused(true);
    }

    const load = () => loadInto(video);

    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          load();
          if (!userPaused.current) video.play().catch(() => setPaused(true));
        } else if (!video.paused) {
          video.pause(); // saves battery while it is off screen
        }
      },
      { rootMargin: priority ? "0px" : "300px 0px" },
    );
    if (priority) load();
    observer.observe(video);
    return () => observer.disconnect();
  }, [src, entry, priority]);

  // Pick the file for the size the clip is shown at, and start downloading it.
  function loadInto(video: HTMLVideoElement) {
    if (video.getAttribute("src")) return;
    const width = video.clientWidth * (window.devicePixelRatio || 1);
    const { video: url, poster: posterUrl } = urls(src, entry, width);
    setPoster(posterUrl);
    video.src = url;
  }

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      loadInto(video);
      video.play().then(() => setPaused(false), () => setPaused(true));
    } else {
      userPaused.current = true;
      video.pause();
      setPaused(true);
    }
  };

  return (
    <span className={`relative block group ${wrapperClassName}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        poster={poster}
        width={entry?.w}
        height={entry?.h}
        aria-label={alt}
        className={className}
        onPlay={() => setPaused(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play animation" : "Pause animation"}
        className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100 group-hover:opacity-100"
      >
        {paused ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
          </svg>
        )}
      </button>
    </span>
  );
}
