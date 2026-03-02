@import "tailwindcss";

@theme {
  --color-editor-bg: #0a0a0b;
  --color-editor-surface: #141416;
  --color-editor-panel: #1a1a1e;
  --color-editor-border: #2a2a30;
  --color-editor-hover: #2e2e35;
  --color-netflix-red: #e50914;
  --color-netflix-red-dark: #b20710;
  --color-accent-blue: #3b82f6;
  --color-accent-purple: #8b5cf6;
  --color-accent-green: #10b981;
  --color-accent-orange: #f59e0b;
  --color-text-primary: #f0f0f0;
  --color-text-secondary: #8a8a96;
  --color-text-muted: #555560;
  --color-timeline-track: #1e1e24;
  --color-timeline-clip: #e50914;
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* {
  scrollbar-width: thin;
  scrollbar-color: #2a2a30 #0a0a0b;
}

*::-webkit-scrollbar {
  width: 6px;
}

*::-webkit-scrollbar-track {
  background: #0a0a0b;
}

*::-webkit-scrollbar-thumb {
  background: #2a2a30;
  border-radius: 3px;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  padding: 0;
  background: #0a0a0b;
  color: #f0f0f0;
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
}

::selection {
  background: rgba(229, 9, 20, 0.4);
  color: #fff;
}

@keyframes scanline {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 5px rgba(229, 9, 20, 0.3); }
  50% { box-shadow: 0 0 20px rgba(229, 9, 20, 0.6); }
}

@keyframes timeline-scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.animate-scanline {
  animation: scanline 8s linear infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}

.animate-timeline-scroll {
  animation: timeline-scroll 20s linear infinite;
}

.animate-blink {
  animation: blink 1s step-end infinite;
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.glass-panel {
  background: rgba(20, 20, 22, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(42, 42, 48, 0.5);
}

.text-gradient-red {
  background: linear-gradient(135deg, #e50914, #ff4d4d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.text-gradient-white {
  background: linear-gradient(135deg, #ffffff, #a0a0a0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.bg-grid {
  background-image: 
    linear-gradient(rgba(42, 42, 48, 0.3) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42, 42, 48, 0.3) 1px, transparent 1px);
  background-size: 40px 40px;
}

.noise-overlay::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.03;
  z-index: 9999;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}
