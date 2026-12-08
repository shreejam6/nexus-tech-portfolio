import { useState } from 'react'
import { Play } from 'lucide-react'

/**
 * Click-to-play video. Only the poster image loads with the page; the video
 * file is fetched when the visitor presses play, so the page stays fast.
 */
export default function VideoPlayer({ src, webm, poster, title, duration, className = '' }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-ink-2 ${className}`}>
      {playing ? (
        <video
          className="absolute inset-0 h-full w-full object-contain"
          poster={poster}
          controls
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-label={`${title} demo video`}
        >
          {webm && <source src={webm} type="video/webm" />}
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group/play absolute inset-0 block h-full w-full cursor-pointer"
          aria-label={`Play ${title} demo video${duration ? ` (${duration})` : ''}`}
        >
          <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover/play:scale-[1.03]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" aria-hidden="true" />
          <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-[0_10px_40px_-6px_rgb(0_0_0/0.6)] ring-8 ring-white/15 transition-transform duration-300 group-hover/play:scale-110" aria-hidden="true">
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
