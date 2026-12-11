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
              className="glass-panel group relative overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Animated corner accent */}
              <div className="absolute top-0 left-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-0 left-0 w-[1px] h-0 bg-accent/60 group-hover:h-16 transition-all duration-500"></div>
                <div className="absolute top-0 left-0 h-[1px] w-0 bg-accent/60 group-hover:w-16 transition-all duration-500"></div>
              </div>

              <div className="p-6 md:p-8 relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12">
                <div className="lg:w-1/3 flex-shrink-0">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-dark border border-dark-border rounded-xl flex items-center justify-center text-accent flex-shrink-0 group-hover:border-accent/30 group-hover:shadow-[0_0_15px_rgba(0,255,65,0.15)] transition-all duration-500">
                      <Briefcase size={22} />
                    </div>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 bg-dark border border-dark-border rounded text-xs font-mono text-accent mb-2">
                        {exp.duration}
                      </span>
                      <h3 className="text-xl font-bold text-white leading-snug">{exp.role}</h3>
                      <p className="text-accent/90 text-sm font-medium mt-1">{exp.company}</p>
                    </div>
                  </div>
                </div>

                <div className="lg:w-2/3 lg:border-l lg:border-dark-border lg:pl-10">
                  <ul className="space-y-3 text-gray-300 text-sm md:text-base">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-accent font-mono mt-0.5 flex-shrink-0">&gt;</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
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
