import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Eye } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-20 relative bg-board-subtle/70 border-t-2 border-dashed border-board-line">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto relative">
          {/* Masking tape accent */}
          <div className="w-28 h-5 bg-amber-200/80 border border-amber-300/80 mx-auto -mb-2.5 relative z-20 rotate-1 rounded-sm shadow-sm" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sketch-card p-8 md:p-12 text-center"
          >
            <motion.div
              whileHover={{ rotate: 4, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 300, damping: 16 }}
              className="w-16 h-16 bg-accent-sticky border-2 border-board-ink rounded-2xl flex items-center justify-center mx-auto mb-6 text-board-ink shadow-[3px_3px_0px_#171717] -rotate-2"
            >
              <FileText size={30} />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-hand font-bold text-board-ink mb-4">Grab My Resume</h2>
            <p className="text-board-muted mb-8 max-w-2xl mx-auto text-lg">
              Looking for a formal overview? Here is my complete resume, highlighting my technical skills, educational background, and professional experience.
            </p>

            <a
              href={portfolioData.resumeUrl}
              className="inline-flex items-center gap-3 btn-primary"
            >
              <Eye size={20} />
              <span>View Resume</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
