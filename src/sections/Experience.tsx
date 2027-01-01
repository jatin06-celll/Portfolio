import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { portfolioData } from '../data/portfolioData';
import { Briefcase } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeader title="Experience" />

        <div className="space-y-8">
          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="sketch-card relative overflow-hidden"
            >
              {/* Hand-drawn marker stripe on top */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="h-1.5 w-full origin-left bg-gradient-to-r from-accent via-blue-400 to-accent-green"
              />

              <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12">
                <div className="lg:w-1/3 flex-shrink-0">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: [-4, 4, 0], scale: 1.06 }}
                      transition={{ duration: 0.35 }}
                      className="w-12 h-12 bg-board-subtle border-2 border-board-ink/80 rounded-xl flex items-center justify-center text-accent flex-shrink-0 shadow-[2px_2px_0px_#171717]"
                    >
                      <Briefcase size={22} />
                    </motion.div>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 bg-accent-sticky border border-amber-300 rounded text-xs font-mono text-board-ink mb-2">
                        {exp.duration}
                      </span>
                      <h3 className="text-2xl font-hand font-bold text-board-ink leading-snug">{exp.role}</h3>
                      <p className="text-accent font-semibold text-sm mt-1">{exp.company}</p>
                    </div>
                  </div>
                </div>

                <div className="lg:w-2/3 lg:border-l-2 lg:border-dashed lg:border-board-line lg:pl-10">
                  <ul className="space-y-3 text-board-muted text-sm md:text-base">
                    {exp.points.map((point, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.08 }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-accent-green font-mono font-bold mt-0.5 flex-shrink-0">&gt;</span>
                        <span className="leading-relaxed">{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
