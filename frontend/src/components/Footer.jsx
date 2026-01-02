import React from 'react';
import { Heart } from 'lucide-react';
import { portfolioData } from '../utils/mockData';

const Footer = () => {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="py-12 px-6"
      style={{
        background: 'rgba(15, 23, 42, 0.9)',
        borderTop: '1px solid rgba(51, 65, 85, 0.5)'
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl font-bold text-white mb-3"
              style={{ fontFamily: 'IBM Plex Mono' }}
            >
              {'<SB />'}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Software Engineer specializing in backend development, system architecture, and healthcare solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get In Touch</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-300"
                >
                  {personal.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personal.phone}`}
                  className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-300"
                >
                  {personal.phone}
                </a>
              </li>
              <li className="text-gray-400 text-sm">{personal.location}</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-6"
          style={{ background: 'rgba(51, 65, 85, 0.5)' }}
        />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm flex items-center">
            © {currentYear} {personal.name}. Made with{' '}
            <Heart size={16} className="mx-1 text-cyan-400" fill="#06b6d4" />
            and code.
          </p>
          <div className="flex gap-6">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-300"
            >
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
