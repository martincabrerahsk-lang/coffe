import VideoBackground from './components/VideoBackground'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'

export default function App() {
  return (
    /*
     * Layer stack:
     *   z-0  → <video>  (VideoBackground)
     *   z-10 → gradient overlay (readability scrim)
     *   z-20 → <nav> + <section> (Navbar + HeroSection)
     */
    <main className="relative min-h-screen w-full overflow-hidden bg-black">

      {/* ── 0: Looping video ──────────────────────────────────── */}
      <VideoBackground />

      {/* ── 1: Dark gradient overlay for legibility ───────────── */}
      <div
        className="absolute inset-0 bg-black/40"
        style={{ zIndex: 10 }}
        aria-hidden="true"
      />

      {/* ── 2: Content (nav + hero) ───────────────────────────── */}
      <div className="relative" style={{ zIndex: 20 }}>
        <Navbar />
        <HeroSection />
      </div>

    </main>
  )
}
