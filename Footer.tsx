import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ExternalLink, Clock, Eye, Film, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Neon Horizons',
    subtitle: 'Brand Campaign Film',
    category: 'Commercial',
    description: 'A cinematic brand film for a luxury tech company, featuring stunning neon-lit environments and dynamic camera movements. Shot in 4K with advanced color grading and VFX compositing.',
    tags: ['After Effects', 'Premiere Pro', 'Color Grading', 'VFX'],
    duration: '2:30',
    views: '125K',
    year: '2024',
    color: '#e50914',
    gradient: 'from-red-900/40 via-orange-900/20 to-transparent',
    accent: 'border-netflix-red/40',
  },
  {
    id: 2,
    title: 'Pulse Motion',
    subtitle: 'Music Video Production',
    category: 'Music Video',
    description: 'High-energy music video with seamless transitions, beat-synced effects, and 3D motion graphics. Blending real footage with digital art for an immersive visual journey.',
    tags: ['Cinema 4D', 'After Effects', 'Motion Graphics', 'Compositing'],
    duration: '3:45',
    views: '89K',
    year: '2024',
    color: '#8b5cf6',
    gradient: 'from-purple-900/40 via-indigo-900/20 to-transparent',
    accent: 'border-accent-purple/40',
  },
  {
    id: 3,
    title: 'Velocity Series',
    subtitle: 'YouTube Content Package',
    category: 'Content Creation',
    description: 'Complete video editing and motion graphics package for a top automotive YouTube channel. Includes intros, lower thirds, transitions, and full episode editing.',
    tags: ['Premiere Pro', 'After Effects', 'Sound Design', 'Thumbnails'],
    duration: '12:00',
    views: '340K',
    year: '2023',
    color: '#3b82f6',
    gradient: 'from-blue-900/40 via-cyan-900/20 to-transparent',
    accent: 'border-accent-blue/40',
  },
  {
    id: 4,
    title: 'Ethereal Spaces',
    subtitle: 'Documentary Short',
    category: 'Documentary',
    description: 'Award-nominated short documentary exploring abandoned architectural spaces. Features drone cinematography, atmospheric sound design, and poetic visual storytelling.',
    tags: ['DaVinci Resolve', 'Sound Design', 'Drone Footage', 'Storytelling'],
    duration: '8:15',
    views: '67K',
    year: '2023',
    color: '#10b981',
    gradient: 'from-emerald-900/40 via-teal-900/20 to-transparent',
    accent: 'border-accent-green/40',
  },
];

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedProject = projects.find(p => p.id === selectedId);

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-editor-bg to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-editor-bg to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-netflix-red" />
            <span className="text-xs font-mono text-netflix-red tracking-[0.3em] uppercase">Featured Work</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">
            <span className="text-gradient-white">Selected</span>{' '}
            <span className="text-gradient-red">Projects</span>
          </h2>
          <p className="text-text-secondary mt-4 max-w-xl text-lg">
            A curated selection of my best work across different genres and styles.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedId(project.id)}
              className={`group relative glass-panel rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/50 ${project.accent} hover:border-opacity-100`}
            >
              {/* Project Preview */}
              <div className={`relative aspect-video bg-gradient-to-br ${project.gradient} bg-editor-surface overflow-hidden`}>
                <div className="absolute inset-0 bg-grid opacity-20" />
                
                {/* Decorative timeline elements */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-editor-bg/80 to-transparent" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={hoveredId === project.id ? { scale: 1.1 } : { scale: 1 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{ backgroundColor: `${project.color}30`, border: `2px solid ${project.color}` }}
                  >
                    <Play size={24} className="ml-1" style={{ color: project.color }} />
                  </motion.div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${project.color}20`, color: project.color, border: `1px solid ${project.color}40` }}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Year */}
                <div className="absolute top-4 right-4">
                  <span className="text-[10px] font-mono text-text-muted bg-editor-bg/60 px-2 py-1 rounded">
                    {project.year}
                  </span>
                </div>

                {/* Decorative video tracks */}
                <div className="absolute bottom-3 left-4 right-4 flex gap-1 opacity-60">
                  <div className="h-1.5 rounded-full flex-[3]" style={{ backgroundColor: `${project.color}50` }} />
                  <div className="h-1.5 rounded-full flex-[2]" style={{ backgroundColor: `${project.color}30` }} />
                  <div className="h-1.5 rounded-full flex-[4]" style={{ backgroundColor: `${project.color}40` }} />
                  <div className="h-1.5 rounded-full flex-[1]" style={{ backgroundColor: `${project.color}60` }} />
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-netflix-red transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-text-muted font-mono">{project.subtitle}</p>
                  </div>
                  <motion.div
                    animate={hoveredId === project.id ? { x: 0, opacity: 1 } : { x: -10, opacity: 0 }}
                    className="mt-1"
                  >
                    <ArrowRight size={18} style={{ color: project.color }} />
                  </motion.div>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1 text-text-muted">
                    <Clock size={12} />
                    <span className="text-xs font-mono">{project.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-text-muted">
                    <Eye size={12} />
                    <span className="text-xs font-mono">{project.views}</span>
                  </div>
                  <div className="flex items-center gap-1 text-text-muted">
                    <Film size={12} />
                    <span className="text-xs font-mono">4K</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono bg-editor-surface border border-editor-border px-2 py-1 rounded text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="glass-panel rounded-2xl max-w-2xl w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Preview */}
              <div className={`relative aspect-video bg-gradient-to-br ${selectedProject.gradient} bg-editor-surface`}>
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${selectedProject.color}20`, border: `2px solid ${selectedProject.color}` }}
                  >
                    <Play size={32} className="ml-1" style={{ color: selectedProject.color }} />
                  </div>
                </div>
                <button
                  onClick={() => setSelectedId(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-editor-bg/80 flex items-center justify-center text-white hover:bg-netflix-red transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="p-8">
                <span
                  className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4"
                  style={{ backgroundColor: `${selectedProject.color}20`, color: selectedProject.color }}
                >
                  {selectedProject.category}
                </span>
                <h3 className="text-3xl font-black text-white mb-2">{selectedProject.title}</h3>
                <p className="text-text-muted font-mono text-sm mb-4">{selectedProject.subtitle}</p>
                <p className="text-text-secondary leading-relaxed mb-6">{selectedProject.description}</p>

                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2 text-text-muted">
                    <Clock size={14} />
                    <span className="text-sm font-mono">{selectedProject.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-muted">
                    <Eye size={14} />
                    <span className="text-sm font-mono">{selectedProject.views} views</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-muted">
                    <Film size={14} />
                    <span className="text-sm font-mono">4K UHD</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono bg-editor-surface border border-editor-border px-3 py-1.5 rounded text-text-secondary">
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="flex items-center gap-2 bg-netflix-red hover:bg-netflix-red-dark px-6 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer">
                  <ExternalLink size={16} />
                  View Full Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
