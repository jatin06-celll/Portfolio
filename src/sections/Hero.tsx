import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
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
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export const Hero: React.FC = () => {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const spotlightBg = useMotionTemplate`radial-gradient(650px circle at ${smoothX}% ${smoothY}%, rgba(0, 255, 65, 0.09), transparent 60%)`;
  const parallaxX = useTransform(smoothX, [0, 100], [-18, 18]);
  const parallaxY = useTransform(smoothY, [0, 100], [-18, 18]);
  const parallaxXReverse = useTransform(smoothX, [0, 100], [16, -16]);
  const parallaxYReverse = useTransform(smoothY, [0, 100], [16, -16]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden scanline-overlay"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: spotlightBg }}
      ></motion.div>
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/8 rounded-full blur-[120px] pointer-events-none"
      ></motion.div>
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-900/15 rounded-full blur-[120px] pointer-events-none"
      ></motion.div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            <span className="text-sm font-mono text-gray-300 border border-dark-border bg-dark-lighter/60 backdrop-blur-sm px-3.5 py-1 rounded-full animate-pulse-glow">
              {portfolioData.hero.status}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            {portfolioData.hero.name}
            <span className="block mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-300 to-emerald-400 drop-shadow-[0_0_20px_rgba(0,255,65,0.2)]">
              {portfolioData.hero.headline}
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
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-3xl leading-relaxed"
          >
            {portfolioData.hero.description}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              href="#projects"
              className="btn-primary text-center"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              href="#contact"
              className="btn-secondary text-center"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative floating icons with cursor parallax */}
      <motion.div
        style={{ x: parallaxX, y: parallaxY }}
        className="absolute right-[10%] top-[28%] hidden lg:block opacity-15 text-accent/60 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Terminal size={120} />
        </motion.div>
      </motion.div>
      <motion.div
        style={{ x: parallaxXReverse, y: parallaxYReverse }}
        className="absolute right-[25%] top-[60%] hidden lg:block opacity-15 text-accent/60 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          <Shield size={80} />
        </motion.div>
      </motion.div>
      <motion.div
        style={{ x: parallaxX, y: parallaxYReverse }}
        className="absolute right-[5%] top-[70%] hidden lg:block opacity-15 text-accent/60 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
        >
          <Database size={100} />
        </motion.div>
      </motion.div>
      <motion.div
        style={{ x: parallaxXReverse, y: parallaxY }}
        className="absolute left-[5%] bottom-[10%] hidden lg:block opacity-15 text-accent/60 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 14, 0], rotate: [0, -3, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <Code2 size={90} />
        </motion.div>
      </motion.div>
    </section>
  );
};
