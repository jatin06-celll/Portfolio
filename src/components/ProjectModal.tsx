import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

type Project = typeof portfolioData.projects[0];

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-board-ink/40 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-board-card border-2 border-board-ink rounded-[20px_16px_22px_18px] shadow-[8px_8px_0px_#171717]"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-board-card/95 backdrop-blur-md border-b-2 border-dashed border-board-ink/20">
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider">System Blueprint</span>
              <h3 className="text-3xl font-hand font-bold text-board-ink">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 text-board-ink bg-board-subtle border-2 border-board-ink/40 hover:border-board-ink hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          <div className="p-6 space-y-8">
            <div>
              <h4 className="text-2xl font-hand font-bold text-board-ink mb-2">Project Overview</h4>
              <p className="text-board-muted leading-relaxed">{project.description}</p>
            </div>

            <div>
              <h4 className="text-2xl font-hand font-bold text-board-ink mb-3">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech, i) => (
                  <span key={i} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-2xl font-hand font-bold text-board-ink mb-3">Key Features</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-board-ink/85 text-sm md:text-base">
                    <CheckCircle2 size={18} className="text-accent-green mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-4 pt-5 border-t-2 border-dashed border-board-ink/20">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center gap-2"
                >
                  <FaGithub size={20} />
                  <span>View Source</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center gap-2"
                >
                  <ExternalLink size={20} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
