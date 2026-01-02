import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import { Card } from './ui/card';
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
    <section
      id="education"
      ref={sectionRef}
      className="py-20 px-6"
      style={{ background: 'rgba(15, 23, 42, 0.5)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Education & Qualifications</h2>
          <p>Academic background and continuous learning journey</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <Card
              key={edu.id}
              className={`p-6 transition-all duration-300 hover:scale-105 ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                backdropFilter: 'blur(10px)',
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Header */}
              <div className="mb-4">
                <div className="flex items-start mb-3">
                  <div
                    className="p-3 rounded-lg mr-4"
                    style={{
                      background: 'rgba(6, 182, 212, 0.1)',
                      border: '1px solid rgba(6, 182, 212, 0.2)'
                    }}
                  >
                    <GraduationCap size={24} className="text-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-1">{edu.degree}</h3>
                    <p className="text-cyan-400 font-medium">{edu.institution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 text-sm text-gray-400 ml-16">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    {edu.period}
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-1" />
                    {edu.location}
                  </div>
                </div>

                <div className="ml-16 mt-2">
                  <span
                    className="px-3 py-1 text-sm font-semibold rounded-full"
                    style={{
                      background: 'rgba(6, 182, 212, 0.2)',
                      color: '#06b6d4',
                      fontFamily: 'IBM Plex Mono'
                    }}
                  >
                    GPA: {edu.gpa}
                  </span>
                </div>
              </div>

              {/* Achievements */}
              {edu.achievements && edu.achievements.length > 0 && (
                <div className="mb-4 ml-16">
                  <div className="flex items-center mb-2">
                    <Award size={16} className="text-cyan-400 mr-2" />
                    <h4 className="text-sm font-semibold text-gray-200">Achievements:</h4>
                  </div>
                  <ul className="space-y-1.5">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-400">
                        <span className="text-cyan-400 mr-2">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Coursework */}
              {edu.coursework && edu.coursework.length > 0 && (
                <div className="ml-16">
                  <h4 className="text-sm font-semibold text-gray-200 mb-2">Key Coursework:</h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs font-medium rounded"
                        style={{
                          background: 'rgba(51, 65, 85, 0.5)',
                          color: '#94a3b8'
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
