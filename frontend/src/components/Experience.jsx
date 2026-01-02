import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, MapPin, Calendar, ChevronRight } from 'lucide-react';
import { Badge } from './ui/badge';
import { portfolioData } from '../utils/mockData';

const Experience = () => {
  const { experience } = portfolioData;
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedExp, setSelectedExp] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative">
      {/* Gradient Mesh */}
      <div className="gradient-mesh">
        <div className="gradient-blob blob-1" style={{ bottom: '10%', left: '10%' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Experience</h2>
          <p>10+ years building scalable applications across multiple industries</p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Company List - Sidebar */}
          <div className={`lg:col-span-1 space-y-3 ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            {experience.map((exp, index) => (
              <button
                key={exp.id}
                onClick={() => setSelectedExp(index)}
                className={`w-full text-left p-6 rounded-2xl transition-all duration-300 group ${
                  selectedExp === index
                    ? 'glass-card border-l-4 border-[#00ff88]'
                    : 'bg-white/5 hover:bg-white/10 border-l-4 border-transparent'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate mb-1">
                      {exp.company}
                    </h3>
                    <p className="text-sm text-white/50 truncate">{exp.title}</p>
                  </div>
                  <ChevronRight
                    size={20}
                    className={`flex-shrink-0 transition-transform ${
                      selectedExp === index
                        ? 'text-[#00ff88] rotate-90'
                        : 'text-white/30 group-hover:text-white/50'
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Experience Details - Main Content */}
          <div className={`lg:col-span-2 ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
            <div className="glass-card p-8 md:p-12">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {experience[selectedExp].title}
                    </h3>
                    <div className="flex items-center gap-3 text-xl text-[#00ff88] font-semibold mb-4">
                      <Briefcase size={24} />
                      {experience[selectedExp].company}
                    </div>
                  </div>
                  <Badge
                    className="text-sm px-4 py-2"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 212, 255, 0.2))',
                      border: '1px solid rgba(0, 255, 136, 0.3)',
                      color: '#00ff88'
                    }}
                  >
                    {experience[selectedExp].type}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-white/60">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} />
                    {experience[selectedExp].period}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} />
                    {experience[selectedExp].location}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-lg text-white/80 leading-relaxed mb-8">
                {experience[selectedExp].description}
              </p>

              {/* Achievements */}
              {experience[selectedExp].achievements && (
                <div className="mb-8">
                  <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-[#00ff88] to-[#00d4ff] rounded-full" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-3">
                    {experience[selectedExp].achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-white/70">
                        <div className="w-2 h-2 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h4 className="text-sm font-semibold text-white/50 mb-3 mono">TECHNOLOGIES</h4>
                <div className="flex flex-wrap gap-2">
                  {experience[selectedExp].technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full text-sm font-medium mono transition-all duration-300 hover:scale-105"
                      style={{
                        background: 'rgba(0, 255, 136, 0.1)',
                        border: '1px solid rgba(0, 255, 136, 0.2)',
                        color: '#00ff88'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
