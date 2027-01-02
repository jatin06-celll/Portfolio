import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Terminal, Shield, Database, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export const Hero: React.FC = () => {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const parallaxX = useTransform(smoothX, [0, 100], [-16, 16]);
  const parallaxY = useTransform(smoothY, [0, 100], [-16, 16]);
  const parallaxXReverse = useTransform(smoothX, [0, 100], [14, -14]);
  const parallaxYReverse = useTransform(smoothY, [0, 100], [14, -14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Subtle whiteboard marker washes */}
      <div className="absolute top-24 left-[12%] w-80 h-80 bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 right-[12%] w-80 h-80 bg-emerald-100/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Draggable sticky-note availability badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-3 mb-7">
            <motion.div
              drag
              dragConstraints={{ left: -40, right: 160, top: -30, bottom: 60 }}
              dragElastic={0.2}
              whileHover={{ scale: 1.03, rotate: 0 }}
              whileDrag={{ scale: 1.06, rotate: 2, cursor: 'grabbing' }}
              className="sticky-note px-4 py-1.5 flex items-center gap-2.5 -rotate-1 cursor-grab select-none group"
              title="Drag sticky note"
            >
              {/* Pushpin dot */}
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-board-ink/60 shadow-sm -ml-1" />
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-green"></span>
              </span>
              <span className="text-sm font-note tracking-wide text-board-ink">
                {portfolioData.hero.status}
              </span>
            </motion.div>
            <span className="hidden sm:inline-block font-hand text-base text-board-muted/80 -rotate-2 select-none">
              ← drag me!
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-board-ink mb-6 leading-tight"
          >
            <span className="font-hand text-6xl md:text-8xl tracking-wide inline-block relative pb-2">
              <span className="sr-only">{portfolioData.hero.name}</span>

              {/* Continuous smooth handwriting wipe */}
              <motion.span
                aria-hidden="true"
                className="inline-block overflow-hidden whitespace-nowrap pr-2"
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.35, delay: 0.2, ease: [0.37, 0, 0.63, 1] }}
              >
                {portfolioData.hero.name}
              </motion.span>

              {/* Hand-drawn marker underline that sweeps across right after writing */}
              <svg
                viewBox="0 0 320 14"
                fill="none"
                aria-hidden="true"
                className="w-full h-3.5 -mt-1 overflow-visible"
              >
                <motion.path
                  d="M2 8.5C80 3.5 190 2.5 316 7.5"
                  stroke="#2563eb"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 1.4, ease: 'easeOut' }}
                />
              </svg>
            </span>
            <span className="block mt-3 text-xl sm:text-2xl md:text-3xl font-sans font-semibold leading-snug text-board-ink">
              <span className="marker-highlight">{portfolioData.hero.headline}</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="inline-block ml-1.5 text-accent font-mono"
              >
                _
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-board-muted mb-10 max-w-3xl leading-relaxed"
          >
            {portfolioData.hero.description}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="btn-primary text-center"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="btn-secondary text-center"
            >
              Contact Me
            </motion.a>

            {/* Handwritten whiteboard margin doodle arrow (self-drawing) */}
            <div className="hidden md:flex items-center gap-2 ml-3 text-board-muted font-hand text-xl select-none">
              <svg width="46" height="26" viewBox="0 0 46 26" fill="none" className="text-accent">
                <motion.path
                  d="M44 6C30 4 16 10 4 18M4 18L11 10M4 18L13 21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.65, ease: 'easeOut' }}
                />
              </svg>
              <motion.span
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="-rotate-2"
              >
                explore my work
              </motion.span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Sketched floating whiteboard doodles with cursor parallax */}
      <motion.div
        style={{ x: parallaxX, y: parallaxY }}
        className="absolute right-[10%] top-[24%] hidden lg:block text-board-ink/15 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="p-5 border-2 border-dashed border-board-ink/20 rounded-2xl rotate-3"
        >
          <Terminal size={96} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
      <motion.div
        style={{ x: parallaxXReverse, y: parallaxYReverse }}
        className="absolute right-[24%] top-[62%] hidden lg:block text-accent/20 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 10, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          <Shield size={74} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
      <motion.div
        style={{ x: parallaxX, y: parallaxYReverse }}
        className="absolute right-[6%] top-[68%] hidden lg:block text-accent-green/20 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
        >
          <Database size={84} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
      <motion.div
        style={{ x: parallaxXReverse, y: parallaxY }}
        className="absolute left-[5%] bottom-[10%] hidden lg:block text-board-ink/12 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -3, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <Code2 size={78} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
};
