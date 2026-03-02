import { motion } from 'framer-motion';
import { Play, ChevronDown, Zap, Award, Clock, Monitor } from 'lucide-react';

const stats = [
  { icon: Clock, value: '5+', label: 'Years Experience' },
  { icon: Monitor, value: '200+', label: 'Projects Delivered' },
  { icon: Award, value: '50+', label: 'Happy Clients' },
  { icon: Zap, value: '24h', label: 'Fast Turnaround' },
];

const tools = [
  'Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop',
  'Illustrator', 'Cinema 4D', 'Blender', 'Figma'
];

export default function HeroAbout() {
  return (
    <section id="about" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-netflix-red/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent-purple/5 rounded-full blur-[100px]" />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[2px] bg-netflix-red/10 animate-scanline" />
      </div>

      {/* Floating Editor Panels - decorative */}
      <motion.div
        className="absolute top-32 right-12 hidden xl:block"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="glass-panel rounded-lg p-3 w-52 opacity-40">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-netflix-red" />
            <span className="text-[10px] font-mono text-text-muted">EFFECTS PANEL</span>
          </div>
          <div className="space-y-1">
            {['Color Correction', 'Glow', 'Motion Blur', 'Sharpen'].map((e, i) => (
              <div key={i} className="text-[10px] font-mono text-text-muted/60 bg-editor-bg/50 px-2 py-1 rounded">
                {e}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-12 hidden xl:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <div className="glass-panel rounded-lg p-3 w-48 opacity-40">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-accent-green" />
            <span className="text-[10px] font-mono text-text-muted">MEDIA BIN</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-video bg-editor-bg/50 rounded-sm" />
            ))}
          </div>
        </div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            {/* Editor-style tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-editor-surface border border-editor-border rounded-full px-4 py-1.5 mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
              <span className="text-xs font-mono text-text-secondary">Available for freelance work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tight mb-6"
            >
              <span className="text-gradient-white">I Craft</span>
              <br />
              <span className="text-gradient-red">Cinematic</span>
              <br />
              <span className="text-gradient-white">Experiences</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-lg text-text-secondary leading-relaxed max-w-lg mb-8"
            >
              I'm <span className="text-white font-semibold">Felipe</span>, a professional video editor and motion designer 
              specializing in high-impact visual storytelling. I transform raw footage into 
              compelling narratives that captivate audiences and elevate brands.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 bg-netflix-red hover:bg-netflix-red-dark px-6 py-3 rounded-lg font-semibold text-sm transition-all hover:shadow-lg hover:shadow-netflix-red/25"
              >
                <Play size={16} className="group-hover:scale-110 transition-transform" />
                View My Work
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 bg-editor-surface hover:bg-editor-hover border border-editor-border px-6 py-3 rounded-lg font-semibold text-sm text-text-secondary hover:text-white transition-all"
              >
                Let's Talk
              </a>
            </motion.div>

            {/* Tools */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="text-xs font-mono text-text-muted mb-3 uppercase tracking-widest">Tools I Master</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, i) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + i * 0.05 }}
                    className="text-xs font-mono bg-editor-surface border border-editor-border px-3 py-1.5 rounded text-text-secondary hover:text-white hover:border-netflix-red/50 transition-all cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Visual Element - Editor Interface Mock */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            {/* Main Preview Window */}
            <div className="glass-panel rounded-xl overflow-hidden">
              {/* Title Bar */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-editor-border bg-editor-bg/50">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-netflix-red" />
                  <div className="w-3 h-3 rounded-full bg-accent-orange" />
                  <div className="w-3 h-3 rounded-full bg-accent-green" />
                </div>
                <span className="text-[10px] font-mono text-text-muted">felipe_showreel_final_v3.prproj</span>
                <div className="text-[10px] font-mono text-text-muted">4K • 60fps</div>
              </div>
              
              {/* Preview Area */}
              <div className="relative aspect-video bg-gradient-to-br from-editor-bg via-editor-surface to-editor-bg flex items-center justify-center">
                <div className="absolute inset-0 bg-grid opacity-10" />
                <motion.div
                  className="relative z-10 text-center"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="w-20 h-20 rounded-full bg-netflix-red/20 border-2 border-netflix-red flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                    <Play size={32} className="text-netflix-red ml-1" />
                  </div>
                  <p className="font-mono text-sm text-text-secondary">SHOWREEL 2024</p>
                </motion.div>
                
                {/* Overlay info */}
                <div className="absolute top-3 left-3 font-mono text-[10px] text-text-muted space-y-1">
                  <div>◈ Sequence 01</div>
                  <div>◈ 3840 × 2160</div>
                </div>
                <div className="absolute top-3 right-3 font-mono text-[10px] text-netflix-red flex items-center gap-1">
                  <span className="animate-blink">●</span> REC
                </div>
                <div className="absolute bottom-3 left-3 font-mono text-[10px] text-text-muted">
                  00:02:34:12
                </div>
                <div className="absolute bottom-3 right-3 font-mono text-[10px] text-text-muted">
                  H.265 | 120Mbps
                </div>
              </div>

              {/* Timeline */}
              <div className="p-3 bg-editor-bg/80 border-t border-editor-border">
                {/* Playback Controls */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1">
                    <div className="w-6 h-6 rounded bg-editor-hover flex items-center justify-center cursor-pointer hover:bg-editor-border transition-colors">
                      <span className="text-[8px] text-text-secondary">⏮</span>
                    </div>
                    <div className="w-7 h-7 rounded bg-netflix-red flex items-center justify-center cursor-pointer hover:bg-netflix-red-dark transition-colors">
                      <Play size={10} className="text-white ml-0.5" />
                    </div>
                    <div className="w-6 h-6 rounded bg-editor-hover flex items-center justify-center cursor-pointer hover:bg-editor-border transition-colors">
                      <span className="text-[8px] text-text-secondary">⏭</span>
                    </div>
                  </div>
                  <div className="font-mono text-[10px] text-text-muted">00:02:34:12 / 00:05:00:00</div>
                </div>

                {/* Tracks */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-text-muted w-6">V3</span>
                    <div className="flex-1 h-4 bg-timeline-track rounded-sm overflow-hidden flex gap-0.5">
                      <motion.div animate={{ width: ['20%', '25%', '20%'] }} transition={{ duration: 4, repeat: Infinity }} className="h-full bg-accent-purple/60 rounded-sm" />
                      <div className="w-[10%] h-full bg-accent-purple/40 rounded-sm" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-text-muted w-6">V2</span>
                    <div className="flex-1 h-4 bg-timeline-track rounded-sm overflow-hidden flex gap-0.5">
                      <div className="w-[15%] h-full bg-accent-blue/60 rounded-sm" />
                      <div className="w-[30%] h-full bg-accent-blue/40 rounded-sm" />
                      <div className="w-[20%] h-full bg-accent-blue/60 rounded-sm" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-text-muted w-6">V1</span>
                    <div className="flex-1 h-5 bg-timeline-track rounded-sm overflow-hidden flex gap-0.5">
                      <div className="w-[25%] h-full bg-netflix-red/70 rounded-sm" />
                      <div className="w-[20%] h-full bg-netflix-red/50 rounded-sm" />
                      <div className="w-[35%] h-full bg-netflix-red/60 rounded-sm" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-accent-green w-6">A1</span>
                    <div className="flex-1 h-3 bg-timeline-track rounded-sm overflow-hidden">
                      <div className="w-[90%] h-full bg-accent-green/30 rounded-sm relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center">
                          {Array.from({ length: 60 }).map((_, i) => (
                            <div
                              key={i}
                              className="w-[1px] bg-accent-green/60 mx-[1px]"
                              style={{ height: `${Math.random() * 100}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-accent-green w-6">A2</span>
                    <div className="flex-1 h-3 bg-timeline-track rounded-sm overflow-hidden">
                      <div className="w-[75%] h-full bg-accent-green/20 rounded-sm relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center">
                          {Array.from({ length: 50 }).map((_, i) => (
                            <div
                              key={i}
                              className="w-[1px] bg-accent-green/40 mx-[1px]"
                              style={{ height: `${Math.random() * 80}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Playhead */}
                <motion.div
                  className="relative mt-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <motion.div
                    className="absolute top-0 w-[2px] h-full bg-netflix-red"
                    animate={{ left: ['30%', '70%', '30%'] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  >
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-netflix-red rotate-45" />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.1 }}
              className="glass-panel rounded-xl p-5 text-center group hover:border-netflix-red/30 transition-all duration-300"
            >
              <stat.icon size={20} className="mx-auto mb-3 text-netflix-red group-hover:scale-110 transition-transform" />
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs text-text-muted font-mono">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center mt-16"
        >
          <motion.a
            href="#projects"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-text-muted hover:text-netflix-red transition-colors"
          >
            <span className="text-xs font-mono">SCROLL DOWN</span>
            <ChevronDown size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
