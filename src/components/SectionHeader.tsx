import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-12">
      <div className="inline-block">
        <h2 className="text-4xl md:text-5xl font-hand font-bold text-board-ink tracking-wide flex items-center gap-3">
          <span className="text-accent font-mono text-xl md:text-2xl select-none">//</span>
          <span>{title}</span>
        </h2>
        {/* Hand-drawn dry-erase marker underline */}
        <motion.svg
          viewBox="0 0 220 14"
          fill="none"
          className="w-full max-w-[220px] h-3 mt-1 overflow-visible"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <motion.path
            d="M2 8.5C45 3.5 110 2.5 218 7.5"
            stroke="#2563eb"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          />
          <motion.path
            d="M14 12C68 9.5 135 8.5 196 11"
            stroke="#16a34a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.65"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
          />
        </motion.svg>
      </div>
      {subtitle && <p className="text-board-muted max-w-2xl mt-3">{subtitle}</p>}
    </div>
  );
};
