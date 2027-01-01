import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { portfolioData } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  };

  const skillCategories = [
    { title: "Language", skills: portfolioData.skills.languages },
    { title: "AI / GenAI", skills: portfolioData.skills.aiGenAi },
    { title: "Web Dev", skills: portfolioData.skills.web },
    { title: "Database", skills: portfolioData.skills.databases },
    { title: "Cloud / DevOps", skills: portfolioData.skills.cloudDevOps },
    { title: "Dev Tools", skills: portfolioData.skills.tools },
    { title: "Core Concepts", skills: portfolioData.skills.core },
  ];

  return (
    <section id="skills" className="py-20 bg-board-subtle/70 border-y-2 border-dashed border-board-line">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2">
          <SectionHeader title="Technical Arsenal" />
          <div className="hidden md:flex items-center gap-2 font-hand text-xl text-board-muted pb-12 -rotate-2 select-none">
            <motion.svg
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              className="text-accent-green"
              whileHover={{ rotate: 72, scale: 1.15 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              <motion.path
                d="M13 2L15.8 9.2L23.5 9.8L17.5 14.8L19.4 22.4L13 18.2L6.6 22.4L8.5 14.8L2.5 9.8L10.2 9.2L13 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            </motion.svg>
            <span>battle-tested stack</span>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -3 }}
              className="sketch-card p-6"
            >
              <h3 className="text-2xl font-hand font-bold text-board-ink mb-4 flex items-center gap-2 border-b border-dashed border-board-line pb-2">
                <span className={index % 2 === 0 ? 'text-accent font-mono text-base' : 'text-accent-green font-mono text-base'}>
                  &gt;
                </span>
                <span>{category.title}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03, type: 'spring', stiffness: 320, damping: 20 }}
                    whileHover={{ y: -2, rotate: i % 2 === 0 ? -2 : 2, scale: 1.05 }}
                    className="tech-pill cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
