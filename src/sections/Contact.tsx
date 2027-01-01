import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative border-t-2 border-dashed border-board-line bg-board">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block font-hand text-2xl text-accent-green mb-2 -rotate-1">
              Let&apos;s draw something together
            </span>
            <h2 className="text-4xl md:text-6xl font-hand font-bold text-board-ink mb-5">
              Let&apos;s Build Something <span className="marker-highlight">Secure</span>.
            </h2>
            <p className="text-lg md:text-xl text-board-muted mb-10">
              Interested in backend development, cybersecurity, or building systems that solve real problems? Let&apos;s connect.
            </p>

            <div className="inline-flex flex-col items-center mb-14 relative">
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="inline-flex items-center gap-2.5 btn-primary text-lg px-8 py-4"
              >
                <Send size={20} />
                <span>Initiate Connection</span>
              </a>
              <div className="hidden sm:flex items-center gap-1.5 mt-3 font-hand text-xl text-accent rotate-1 select-none">
                <svg width="26" height="20" viewBox="0 0 26 20" fill="none">
                  <path
                    d="M4 16C8 8 15 4 22 4M22 4L16 1M22 4L17 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>ping my inbox</span>
              </div>
            </div>

            <div className="flex justify-center gap-5 flex-wrap">
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="p-4 sketch-card text-board-muted hover:text-accent transition-colors"
                aria-label="Email"
              >
                <Mail size={26} />
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sketch-card text-board-muted hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={26} />
              </a>
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sketch-card text-board-muted hover:text-board-ink transition-colors"
                aria-label="GitHub"
              >
                <FaGithub size={26} />
              </a>
              <a
                href={portfolioData.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sketch-card text-board-muted hover:text-accent-green transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram size={26} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
