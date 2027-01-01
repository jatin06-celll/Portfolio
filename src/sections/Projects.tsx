import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectModal } from '../components/ProjectModal';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink, Network, Mail, ShieldAlert, Cpu, ChevronLeft, ChevronRight, Brain, BookOpen } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const PROJECTS_PER_PAGE = 2;

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<typeof portfolioData.projects[0] | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const totalPages = Math.ceil(portfolioData.projects.length / PROJECTS_PER_PAGE);

  const getProjectIcon = (id: string) => {
    switch (id) {
      case 'dpi': return <Network size={30} className="text-accent" />;
      case 'boxtracker': return <Mail size={30} className="text-accent-green" />;
      case 'ciphershield': return <ShieldAlert size={30} className="text-accent" />;
      case 'socketchess': return <Cpu size={30} className="text-accent-green" />;
      case 'dsabot': return <Brain size={30} className="text-accent" />;
      case 'wsd': return <BookOpen size={30} className="text-accent-green" />;
      default: return <Cpu size={30} className="text-accent" />;
    }
  };

  const getCurrentProjects = () => {
    const start = currentPage * PROJECTS_PER_PAGE;
    return portfolioData.projects.slice(start, start + PROJECTS_PER_PAGE);
  };

  const goToPage = useCallback((page: number) => {
    setDirection(page > currentPage ? 1 : -1);
    setCurrentPage(page);
  }, [currentPage]);

  const nextPage = useCallback(() => {
    if (currentPage < totalPages - 1) {
      setDirection(1);
      setCurrentPage(prev => prev + 1);
    }
  }, [currentPage, totalPages]);

  const prevPage = useCallback(() => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(prev => prev - 1);
    }
  }, [currentPage]);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentPage(prev => (prev + 1) % totalPages);
    }, 6000);
    return () => clearInterval(timer);
  }, [totalPages]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 180 : -180,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -180 : 180,
      opacity: 0,
      scale: 0.97,
    }),
  };

  return (
    <section id="projects" className="py-20 bg-board-subtle/70 border-y-2 border-dashed border-board-line overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div className="mb-0">
            <SectionHeader title="Featured Systems" />
          </div>
          <div className="flex items-center gap-3 text-sm font-mono text-board-muted pb-2">
            <span>
              <span className="text-accent font-bold">0{currentPage + 1}</span>
              <span className="mx-1 text-board-muted/60">/</span>
              <span>0{totalPages}</span>
            </span>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-12 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full border-2 flex items-center justify-center transition-all duration-200 bg-board-card ${
              currentPage === 0
                ? 'border-board-line text-board-muted/40 cursor-not-allowed opacity-40'
                : 'border-board-ink text-board-ink shadow-[2px_2px_0px_#171717] hover:bg-blue-50 hover:text-accent hover:border-accent'
            }`}
            aria-label="Previous projects"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextPage}
            disabled={currentPage === totalPages - 1}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-12 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full border-2 flex items-center justify-center transition-all duration-200 bg-board-card ${
              currentPage === totalPages - 1
                ? 'border-board-line text-board-muted/40 cursor-not-allowed opacity-40'
                : 'border-board-ink text-board-ink shadow-[2px_2px_0px_#171717] hover:bg-blue-50 hover:text-accent hover:border-accent'
            }`}
            aria-label="Next projects"
          >
            <ChevronRight size={20} />
          </button>

          {/* Projects grid with AnimatePresence */}
          <div className="overflow-hidden min-h-[420px] md:min-h-[380px] py-2 px-1">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPage}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.25 },
                }}
                className="grid md:grid-cols-2 gap-8"
              >
                {getCurrentProjects().map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, delay: index * 0.12 }}
                    className="sketch-card group relative overflow-hidden flex flex-col h-full"
                  >
                    <div className="p-6 md:p-8 flex-grow flex flex-col relative z-10">
                      <div className="flex justify-between items-start mb-5">
                        <div className="w-14 h-14 bg-board-subtle border-2 border-board-ink/80 rounded-xl flex items-center justify-center shadow-[3px_3px_0px_rgba(23,23,23,0.12)] group-hover:border-accent group-hover:-rotate-6 group-hover:scale-105 transition-all duration-300">
                          {getProjectIcon(project.id)}
                        </div>
                        <div className="flex gap-2.5">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg border border-board-line text-board-muted hover:text-board-ink hover:border-board-ink transition-colors"
                              aria-label={`${project.title} GitHub`}
                            >
                              <FaGithub size={18} />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg border border-board-line text-board-muted hover:text-accent hover:border-accent transition-colors"
                              aria-label={`${project.title} Live Demo`}
                            >
                              <ExternalLink size={18} />
                            </a>
                          )}
                        </div>
                      </div>

                      <h3 className="text-3xl font-hand font-bold text-board-ink mb-2 group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-board-muted text-sm mb-6 flex-grow leading-relaxed">
                        {project.shortDescription}
                      </p>

                      <div className="space-y-4 mt-auto">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.slice(0, 4).map((tech, i) => (
                            <span key={i} className="tech-pill text-[11px]">
                              {tech}
                            </span>
                          ))}
                          {project.stack.length > 4 && (
                            <span className="tech-pill text-[11px] bg-transparent">+{project.stack.length - 4}</span>
                          )}
                        </div>

                        <button
                          onClick={() => setSelectedProject(project)}
                          className="w-full py-2.5 mt-4 text-sm font-mono font-medium text-board-ink bg-board-subtle border-2 border-board-ink/75 rounded-xl hover:bg-accent hover:text-white hover:border-board-ink shadow-[2px_2px_0px_#171717] transition-all duration-200"
                        >
                          [ EXECUTE view_details ]
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center mt-8 gap-3">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToPage(i)}
              className={`relative transition-all duration-300 ${
                i === currentPage
                  ? 'w-10 h-2.5 rounded-full bg-accent border border-board-ink'
                  : 'w-2.5 h-2.5 rounded-full bg-board-line hover:bg-board-muted'
              }`}
              aria-label={`Go to page ${i + 1}`}
            >
              {i === currentPage && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Keyboard hint */}
        <p className="text-center mt-4 text-xs font-hand text-board-muted tracking-wide">
          Use arrows or dots to navigate
        </p>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
