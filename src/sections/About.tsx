import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { portfolioData } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeader title="About Me" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-none"
          >
            <p className="text-lg text-board-muted leading-relaxed font-sans">
              {portfolioData.about.text}
            </p>
            <div className="mt-6 flex items-center gap-3 font-hand text-2xl text-accent">
              <svg width="32" height="18" viewBox="0 0 32 18" fill="none">
                <path
                  d="M2 9H28M28 9L21 3M28 9L21 15"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Always learning, always shipping.</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative"
          >
            {/* Masking tape strip on top */}
            <div className="w-24 h-5 bg-amber-200/80 border border-amber-300/80 mx-auto -mb-2.5 relative z-20 -rotate-2 rounded-sm shadow-sm" />

            <div className="sketch-card p-6 relative">
              <div className="flex items-center justify-between mb-4 border-b-2 border-dashed border-board-ink/15 pb-3.5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400 border border-board-ink/30"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400 border border-board-ink/30"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400 border border-board-ink/30"></div>
                </div>
                <div className="text-xs text-board-muted font-mono">system_status.sh</div>
              </div>
              <div className="font-mono text-sm text-board-muted space-y-2.5">
                <p><span className="text-accent font-semibold">~</span> $ whoami</p>
                <p className="text-board-ink font-semibold">jatin_pathak</p>
                <p><span className="text-accent font-semibold">~</span> $ cat current_focus.txt</p>
                <p className="text-board-ink font-semibold">Backend Systems, Cloud & AI, Cybersecurity</p>
                <p><span className="text-accent font-semibold">~</span> $ uptime</p>
                <p className="text-board-ink font-semibold">
                  B.E. Student (2023-2027) | CGPA: <span className="marker-highlight-green">{portfolioData.education.cgpa}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
