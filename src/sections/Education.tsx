import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Users, Award } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Education & Certification Column */}
          <div>
            <SectionHeader title="Education" />
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sketch-card p-6 mb-12 border-l-4 border-l-accent"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-board-subtle rounded-xl border-2 border-board-ink/75 text-accent shadow-[2px_2px_0px_#171717]">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-hand font-bold text-board-ink">{portfolioData.education.degree}</h3>
                  <p className="text-accent font-semibold mt-1">{portfolioData.education.institution}</p>
                  <p className="text-board-muted text-sm mt-1">
                    {portfolioData.education.location} | {portfolioData.education.period}
                  </p>
                  <div className="mt-4 inline-block px-3 py-1 bg-accent-sticky border border-amber-300 rounded text-sm text-board-ink font-mono">
                    CGPA: <span className="font-bold">{portfolioData.education.cgpa}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <SectionHeader title="Certifications" />
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="sketch-card p-6"
            >
              {portfolioData.certifications.map((cert, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="p-3 bg-board-subtle rounded-xl border-2 border-board-ink/75 text-accent-green shadow-[2px_2px_0px_#171717]">
                    <Award size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-hand font-bold text-board-ink">{cert.title}</h3>
                    <p className="text-board-muted mt-0.5">{cert.issuer}</p>
                    <p className="text-board-muted/80 text-xs font-mono mt-1.5 bg-board-subtle inline-block px-2 py-0.5 rounded border border-board-line">
                      {cert.ID}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Extracurricular Column */}
          <div>
            <SectionHeader title="Extracurricular" />
            <div className="space-y-6">
              {portfolioData.extracurricular.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="sketch-card p-6"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-board-subtle rounded-xl border-2 border-board-ink/75 text-accent shadow-[2px_2px_0px_#171717]">
                      <Users size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-hand font-bold text-board-ink">{activity.role}</h3>
                      <p className="text-accent-green font-semibold text-sm mt-0.5">{activity.organization}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-board-muted text-sm pl-2">
                    {activity.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-accent font-mono font-bold mt-0.5">-</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
