import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../utils/mockData';

const Hero = () => {
  const { personal, stats } = portfolioData;
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ paddingTop: '100px' }}
    >
      {/* Gradient Mesh */}
      <div className="gradient-mesh">
        <div className="gradient-blob blob-1" />
        <div className="gradient-blob blob-2" />
        <div className="gradient-blob blob-3" />
      </div>

      {/* Parallax Elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
        }}
      >
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#00ff88]/20 to-transparent blur-2xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-gradient-to-br from-[#00d4ff]/20 to-transparent blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card animate-fadeInUp">
            <Sparkles size={16} className="text-[#00ff88]" />
            <span className="text-sm font-medium mono">Available for new opportunities</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-6 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            <h1 className="text-7xl md:text-9xl font-bold leading-none tracking-tight">
              <span className="block text-white/50">Hi, I'm</span>
              <span className="block gradient-text">{personal.name.split(' ')[0]}</span>
              <span className="block gradient-text-alt">{personal.name.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-3xl md:text-5xl font-bold text-white/80">
              {personal.title}
            </p>
          </div>

          {/* Tagline */}
          <p
            className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto leading-relaxed animate-fadeInUp"
            style={{ animationDelay: '0.2s' }}
          >
            Building scalable backend systems for <span className="gradient-text font-semibold">healthcare</span>,{' '}
            <span className="gradient-text-alt font-semibold">telecom</span>, and{' '}
            <span className="gradient-text font-semibold">media</span> with 10+ years of expertise
          </p>

          {/* Stats Bento Box */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16 animate-scaleIn"
            style={{ animationDelay: '0.3s' }}
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card p-6 text-center hover-lift group"
              >
                <div className="text-5xl md:text-6xl font-bold mono gradient-text mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div
            className="flex flex-wrap items-center justify-center gap-4 mt-12 animate-fadeInUp"
            style={{ animationDelay: '0.4s' }}
          >
            <Button
              onClick={(e) => handleNavClick(e, '#projects')}
              className="bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-black font-semibold px-8 py-6 text-lg hover:shadow-2xl hover:shadow-[#00ff88]/50 transition-all duration-300 hover:scale-105"
            >
              View My Work
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              onClick={(e) => handleNavClick(e, '#contact')}
              variant="outline"
              className="border-2 border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg backdrop-blur-sm transition-all duration-300 hover:border-[#00ff88]"
            >
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div
            className="flex items-center justify-center gap-4 mt-8 animate-fadeInUp"
            style={{ animationDelay: '0.5s' }}
          >
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full glass-card hover:bg-white/10 transition-all duration-300 hover:scale-110 group"
              aria-label="GitHub"
            >
              <Github size={24} className="text-white/70 group-hover:text-[#00ff88] transition-colors" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full glass-card hover:bg-white/10 transition-all duration-300 hover:scale-110 group"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} className="text-white/70 group-hover:text-[#00d4ff] transition-colors" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-4 rounded-full glass-card hover:bg-white/10 transition-all duration-300 hover:scale-110 group"
              aria-label="Email"
            >
              <Mail size={24} className="text-white/70 group-hover:text-[#ff0080] transition-colors" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-gradient-to-b from-[#00ff88] to-transparent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
