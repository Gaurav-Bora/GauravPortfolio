import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ExternalLink, Folder, Layers, Shield, Zap } from 'lucide-react';
import type { Project } from '../data/resumeData';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Setup motion variables for tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse positions to rotational angles
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { damping: 25, stiffness: 200 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { damping: 25, stiffness: 200 });

  // Map mouse positions to glow shifts
  const glowX = useTransform(x, [-0.5, 0.5], ["10%", "90%"]);
  const glowY = useTransform(y, [-0.5, 0.5], ["10%", "90%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Normalized position from -0.5 to 0.5
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Select accent utility classes
  const getAccentStyles = () => {
    switch (project.accentColor) {
      case 'teal':
        return {
          border: 'border-cyber-teal/20 hover:border-cyber-teal/60',
          glow: 'rgba(0, 242, 254, 0.15)',
          text: 'text-cyber-teal text-glow-teal',
          tag: 'bg-cyber-teal/5 text-cyber-teal border-cyber-teal/20',
          bulletIcon: <Layers className="w-3.5 h-3.5 text-cyber-teal inline mr-2 shrink-0" />,
          shadow: 'hover:shadow-neon-teal'
        };
      case 'green':
        return {
          border: 'border-cyber-green/20 hover:border-cyber-green/60',
          glow: 'rgba(16, 185, 129, 0.15)',
          text: 'text-cyber-green text-glow-green',
          tag: 'bg-cyber-green/5 text-cyber-green border-cyber-green/20',
          bulletIcon: <Shield className="w-3.5 h-3.5 text-cyber-green inline mr-2 shrink-0" />,
          shadow: 'hover:shadow-neon-green'
        };
      case 'blue':
      default:
        return {
          border: 'border-cyber-blue/20 hover:border-cyber-blue/60',
          glow: 'rgba(79, 172, 254, 0.15)',
          text: 'text-cyber-blue text-glow-blue',
          tag: 'bg-cyber-blue/5 text-cyber-blue border-cyber-blue/20',
          bulletIcon: <Zap className="w-3.5 h-3.5 text-cyber-blue inline mr-2 shrink-0" />,
          shadow: 'hover:shadow-neon-blue'
        };
    }
  };

  const accent = getAccentStyles();

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-xl glassmorphism ${accent.border} ${accent.shadow} p-6 flex flex-col justify-between transition-all duration-300 overflow-hidden h-full group`}
    >
      {/* Sleek Dynamic Radial Glow Overlay on hover */}
      <motion.div
        className="absolute -inset-px pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
        style={{
          background: useTransform(
            [glowX, glowY],
            (latest) => `radial-gradient(circle 180px at ${latest[0]} ${latest[1]}, ${accent.glow}, transparent 80%)`
          ),
        }}
      />

      <div style={{ transform: 'translateZ(20px)' }} className="flex flex-col space-y-4">
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyber-dark border border-white/5 flex items-center justify-center">
              <Folder className="w-4 h-4 text-gray-400 group-hover:text-cyber-teal transition-colors" />
            </div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">
              {project.type}
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center space-x-3">
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                title="View Codebase"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                title="Open Application"
              >
                <ExternalLink className="w-4.5 h-4.5" />
              </a>
            )}
          </div>
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 className={`text-xl font-bold tracking-tight font-sans text-white group-hover:${accent.text} transition-colors`}>
            {project.title}
          </h3>
          <p className="text-xs font-mono text-gray-400 mt-1 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Bullet Highlights */}
        <ul className="text-xs text-gray-300 space-y-2 mt-2 leading-relaxed">
          {project.highlights.map((bullet, idx) => (
            <li key={idx} className="flex items-start">
              {accent.bulletIcon}
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Badges footer */}
      <div style={{ transform: 'translateZ(10px)' }} className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className={`text-[10px] font-mono px-2 py-0.5 rounded border ${accent.tag} transition-all duration-300`}
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
