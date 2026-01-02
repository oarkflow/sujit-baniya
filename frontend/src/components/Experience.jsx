import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { portfolioData } from '../utils/mockData';

const Experience = () => {
  const { experience } = portfolioData;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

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
    <section id="experience" ref={sectionRef} className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Professional Experience</h2>
          <p>10+ years of hands-on experience building scalable applications</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div
            className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 hidden md:block"
            style={{ background: 'rgba(6, 182, 212, 0.2)' }}
          />

          {/* Experience Items */}
          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`md:flex md:items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className="md:w-1/2 md:px-8">
                    <Card
                      className="p-6 transition-all duration-300 hover:scale-105"
                      style={{
                        background: 'rgba(30, 41, 59, 0.5)',
                        border: '1px solid rgba(51, 65, 85, 0.5)',
                        backdropFilter: 'blur(10px)'
                      }}
                    >
                      {/* Header */}
                      <div className="mb-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                          <Badge
                            className="ml-2 text-xs"
                            style={{
                              background: 'rgba(6, 182, 212, 0.2)',
                              color: '#06b6d4',
                              border: '1px solid rgba(6, 182, 212, 0.3)'
                            }}
                          >
                            {exp.type}
                          </Badge>
                        </div>
                        <div className="flex items-center text-cyan-400 text-lg font-medium mb-3">
                          <Briefcase size={18} className="mr-2" />
                          {exp.company}
                        </div>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                          <div className="flex items-center">
                            <Calendar size={16} className="mr-1" />
                            {exp.period}
                          </div>
                          <div className="flex items-center">
                            <MapPin size={16} className="mr-1" />
                            {exp.location}
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      {exp.achievements && exp.achievements.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-200 mb-2">Key Achievements:</h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, idx) => (
                              <li key={idx} className="flex items-start text-sm text-gray-400">
                                <span className="text-cyan-400 mr-2">•</span>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 text-xs font-medium rounded-full"
                            style={{
                              background: 'rgba(6, 182, 212, 0.1)',
                              color: '#67e8f9',
                              border: '1px solid rgba(6, 182, 212, 0.2)'
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex items-center justify-center w-12 h-12 absolute left-1/2 transform -translate-x-1/2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        background: '#06b6d4',
                        boxShadow: '0 0 0 4px rgba(6, 182, 212, 0.2)'
                      }}
                    />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
