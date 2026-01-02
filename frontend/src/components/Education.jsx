import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Award, Book } from 'lucide-react';
import { portfolioData } from '../utils/mockData';

const Education = () => {
  const { education } = portfolioData;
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
    <section id="education" ref={sectionRef} className="relative py-20">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Education</h2>
          <p>Academic foundation in Computer Application</p>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={edu.id}
              className={`glass-card p-8 ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={32} className="text-black" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-[#00ff88] font-semibold mb-2">{edu.institution}</p>
                  <p className="text-sm text-white/50">{edu.location} • {edu.period}</p>
                  <div className="inline-block mt-3 px-4 py-1 rounded-full bg-gradient-to-r from-[#00ff88]/20 to-[#00d4ff]/20 border border-[#00ff88]/30">
                    <span className="text-[#00ff88] font-semibold mono text-sm">GPA: {edu.gpa}</span>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              {edu.achievements && edu.achievements.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Award size={18} className="text-[#00d4ff]" />
                    <h4 className="text-sm font-semibold text-white/80 mono">ACHIEVEMENTS</h4>
                  </div>
                  <ul className="space-y-2">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-white/60 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-1.5 flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Coursework */}
              {edu.coursework && edu.coursework.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Book size={18} className="text-[#00d4ff]" />
                    <h4 className="text-sm font-semibold text-white/80 mono">COURSEWORK</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs font-medium rounded-lg"
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: 'rgba(255, 255, 255, 0.6)',
                          border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
