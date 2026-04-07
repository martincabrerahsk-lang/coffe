/* ─── Fade-rise animations ─────────────────────────── */

@keyframes fadeRise {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-rise {
  opacity: 0;
  animation: fadeRise 0.8s ease-out forwards;
}

.animate-fade-rise-delay {
  opacity: 0;
  animation: fadeRise 0.8s ease-out 0.2s forwards;
}

.animate-fade-rise-delay-2 {
  opacity: 0;
  animation: fadeRise 0.8s ease-out 0.4s forwards;
}

/* ─── Global resets ────────────────────────────────── */

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body,
#root {
  height: 100%;
  width: 100%;
}

body {
  background-color: #000;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
