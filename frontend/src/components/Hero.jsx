import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../utils/mockData';

const Hero = () => {
  const { personal, stats, specializations } = portfolioData;
  const [animatedStats, setAnimatedStats] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    stats.forEach((stat, index) => {
      let currentStep = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        setAnimatedStats((prev) => {
          const newStats = [...prev];
          newStats[index] = Math.min(Math.round(increment * currentStep), stat.value);
          return newStats;
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    });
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
      style={{ paddingTop: '100px', paddingBottom: '80px' }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3), transparent)',
            filter: 'blur(60px)'
          }}
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(8, 145, 178, 0.3), transparent)',
            filter: 'blur(80px)'
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-slideInLeft">
            <div className="inline-block">
              <span
                className="text-cyan-400 text-sm font-medium px-4 py-2 rounded-full"
                style={{
                  background: 'rgba(6, 182, 212, 0.1)',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                  fontFamily: 'IBM Plex Mono'
                }}
              >
                Available for new opportunities
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Hi, I'm{' '}
              <span className="text-gradient">{personal.name}</span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-gray-300">
              {personal.title}
            </h2>

            <p className="text-lg text-gray-400 leading-relaxed">
              {personal.tagline}
            </p>

            {/* Specializations */}
            <div className="flex flex-wrap gap-3 pt-4">
              {specializations.map((spec, index) => (
                <span
                  key={index}
                  className="px-4 py-2 text-sm font-medium text-cyan-300 rounded-lg"
                  style={{
                    background: 'rgba(6, 182, 212, 0.1)',
                    border: '1px solid rgba(6, 182, 212, 0.2)'
                  }}
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <Button
                onClick={(e) => handleNavClick(e, '#projects')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 text-base font-medium transition-all duration-300 hover:scale-105"
              >
                View My Work
                <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button
                variant="outline"
                className="border-slate-600 text-gray-300 hover:bg-slate-800 hover:text-white px-6 py-3 text-base transition-all duration-300"
              >
                <Download className="mr-2" size={18} />
                Download Resume
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
                style={{
                  background: 'rgba(51, 65, 85, 0.5)',
                  border: '1px solid rgba(51, 65, 85, 0.8)'
                }}
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
                style={{
                  background: 'rgba(51, 65, 85, 0.5)',
                  border: '1px solid rgba(51, 65, 85, 0.8)'
                }}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-3 rounded-lg text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
                style={{
                  background: 'rgba(51, 65, 85, 0.5)',
                  border: '1px solid rgba(51, 65, 85, 0.8)'
                }}
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Content - Image & Stats */}
          <div className="space-y-8 animate-slideInRight">
            {/* Profile Image */}
            <div className="relative">
              <div
                className="absolute inset-0 rounded-2xl opacity-20"
                style={{
                  background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.3), rgba(8, 145, 178, 0.3))',
                  filter: 'blur(20px)',
                  transform: 'scale(1.05)'
                }}
              />
              <img
                src={personal.image}
                alt={personal.name}
                className="relative w-full rounded-2xl shadow-2xl"
                style={{
                  border: '2px solid rgba(6, 182, 212, 0.2)',
                  objectFit: 'cover',
                  aspectRatio: '1/1'
                }}
              />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl text-center transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'rgba(30, 41, 59, 0.5)',
                    border: '1px solid rgba(51, 65, 85, 0.5)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <div className="text-3xl font-bold text-cyan-400 mono">
                    {animatedStats[index]}{stat.suffix}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-slate-600 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-cyan-400 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
