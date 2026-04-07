import { useEffect, useRef } from 'react'

const VIDEO_URL =
  'https://cdn.pixabay.com/video/2020/02/24/32771-393963495_large.mp4'

const FADE_DURATION = 0.5   // seconds for fade in / fade out
const RESTART_DELAY = 100   // ms between ended and restart

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // ── Continuous fade monitor via rAF ──────────────────────────
    const tick = () => {
      if (!video.paused && video.duration) {
        const t = video.currentTime
        const d = video.duration

        if (t < FADE_DURATION) {
          // Fade in
          video.style.opacity = String(t / FADE_DURATION)
        } else if (t > d - FADE_DURATION) {
          // Fade out
          video.style.opacity = String((d - t) / FADE_DURATION)
        } else {
          video.style.opacity = '1'
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    // ── Seamless loop on ended ────────────────────────────────────
    const handleEnded = () => {
      video.style.opacity = '0'
      setTimeout(() => {
        video.currentTime = 0
        video.play().catch(() => {/* autoplay policy – silently ignored */})
      }, RESTART_DELAY)
    }

    // ── Start playback ────────────────────────────────────────────
    video.style.opacity = '0'
    video.play().catch(() => {/* autoplay policy – silently ignored */})
    rafRef.current = requestAnimationFrame(tick)
    video.addEventListener('ended', handleEnded)

    return () => {
      cancelAnimationFrame(rafRef.current)
      video.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      src={VIDEO_URL}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      className="absolute w-full h-full object-cover"
      style={{
        top: '0px',
        inset: '0 0 0 0',
        opacity: 0,
        transition: 'none',
        zIndex: 0,
      }}
    />
  )
}
