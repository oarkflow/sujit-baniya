import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { portfolioData } from '../utils/mockData';

const Footer = () => {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-bold mono gradient-text mb-4">&lt;SB /&gt;</h3>
            <p className="text-white/60 leading-relaxed">
              Software Engineer specializing in backend development, system architecture, and healthcare solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 mono">QUICK LINKS</h4>
            <div className="space-y-2">
              {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block text-white/60 hover:text-[#00ff88] transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 mono">GET IN TOUCH</h4>
            <div className="space-y-2 text-white/60">
              <a href={`mailto:${personal.email}`} className="block hover:text-[#00ff88] transition-colors">
                {personal.email}
              </a>
              <a href={`tel:${personal.phone}`} className="block hover:text-[#00ff88] transition-colors">
                {personal.phone}
              </a>
              <p>{personal.location}</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm flex items-center gap-2">
            © {currentYear} {personal.name}. Made with
            <Heart size={16} className="text-[#ff0080]" fill="#ff0080" />
            and
            <span className="gradient-text font-semibold">code</span>
          </p>
          <div className="flex gap-6">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-[#00ff88] transition-colors text-sm"
            >
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-[#00d4ff] transition-colors text-sm"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-[#00ff88] to-[#00d4ff] flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg z-40"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} className="text-black" />
      </button>
    </footer>
  );
};

export default Footer;
