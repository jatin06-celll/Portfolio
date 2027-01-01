import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-board/95 backdrop-blur-md border-b-2 border-board-ink/15 py-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a
          href="#home"
          className="text-3xl font-hand font-bold text-board-ink tracking-wide flex items-center gap-1.5 group"
        >
          <span className="text-accent font-mono text-xl group-hover:-translate-x-0.5 transition-transform">&lt;</span>
          <span>{portfolioData.hero.name.split(' ')[0]}</span>
          <span className="text-accent font-mono text-xl group-hover:translate-x-0.5 transition-transform">/&gt;</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link group py-1"
              >
                <span>{link.name}</span>
                <span className="block h-[2px] w-0 bg-accent rounded-full group-hover:w-full transition-all duration-200" />
              </a>
            ))}
          </div>
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl border-2 border-board-ink/20 text-board-ink hover:border-accent hover:text-accent hover:bg-blue-50/70 transition-all"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-xl border-2 border-board-ink/20 text-board-ink hover:border-board-ink transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-board border-b-2 border-board-ink/20 py-4 px-6 flex flex-col gap-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-board-ink hover:text-accent font-medium py-2 border-b border-dashed border-board-line"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-board-ink hover:text-accent font-medium py-2"
          >
            <FaGithub size={20} />
            GitHub
          </a>
        </div>
      )}

      {/* Dry-erase marker scroll progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-accent via-blue-400 to-accent-green pointer-events-none"
      />
    </nav>
  );
};
