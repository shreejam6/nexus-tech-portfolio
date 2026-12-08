import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

/**
 * Click-to-play video that works on phones (including iPhone Safari).
 *
 * The <video> element is always in the page with preload="none", so only the
 * poster image loads up front. Pressing the play button calls video.play()
 * directly inside the tap, which every mobile browser accepts as a user
 * gesture. MP4 (H.264) is listed first because every phone can play it;
 * the optional WebM is only a fallback.
 */
export default function VideoPlayer({ src, webm, poster, title, duration, className = '' }) {
  const videoRef = useRef(null)
  const [started, setStarted] = useState(false)

  const start = () => {
    const video = videoRef.current
    if (!video) return
    setStarted(true)
    video.muted = true // demo recordings have no sound; muted playback is always allowed
    const attempt = video.play()
    // If the browser still refuses, the native controls are now visible so a second tap plays it.
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
  }

  return (
    <div className={`relative overflow-hidden bg-ink-2 ${className}`}>
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-contain"
        poster={poster}
        controls={started}
        muted
        playsInline
        preload="none"
        aria-label={`${title} demo video`}
      >
        <source src={src} type="video/mp4" />
        {webm && <source src={webm} type="video/webm" />}
      </video>

      {!started && (
        <button
          type="button"
          onClick={start}
          className="group/play absolute inset-0 block h-full w-full cursor-pointer"
          aria-label={`Play ${title} demo video${duration ? ` (${duration})` : ''}`}
        >
          <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover/play:scale-[1.03]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" aria-hidden="true" />
          <span className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-[0_10px_40px_-6px_rgb(0_0_0/0.6)] ring-8 ring-white/15 transition-transform duration-300 group-hover/play:scale-110 sm:h-16 sm:w-16" aria-hidden="true">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm" aria-hidden="true">
            <Play className="h-3 w-3 fill-current" /> Watch demo{duration ? ` · ${duration}` : ''}
          </span>
        </button>
      )}
    </div>
  )
}
