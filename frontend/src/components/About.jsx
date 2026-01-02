import React, { useEffect, useRef, useState } from 'react';
import { Card } from './ui/card';
import { portfolioData } from '../utils/mockData';

const About = () => {
  const { about } = portfolioData;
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
      id="about"
      ref={sectionRef}
      className="py-20 px-6"
      style={{ background: 'rgba(15, 23, 42, 0.5)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>About Me</h2>
          <p>Learn more about my background and expertise</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Description */}
          <div className={`space-y-6 ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            <div
              className="p-6 rounded-xl"
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(51, 65, 85, 0.5)'
              }}
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                {about.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">What I Do Best</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div
                    className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                    style={{ background: '#06b6d4' }}
                  />
                  <span className="text-gray-400">
                    Building scalable API endpoints and backend systems for complex applications
                  </span>
                </li>
                <li className="flex items-start">
                  <div
                    className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                    style={{ background: '#06b6d4' }}
                  />
                  <span className="text-gray-400">
                    Architecting healthcare systems with focus on medical coding and data management
                  </span>
                </li>
                <li className="flex items-start">
                  <div
                    className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                    style={{ background: '#06b6d4' }}
                  />
                  <span className="text-gray-400">
                    Leading development teams and mentoring junior developers
                  </span>
                </li>
                <li className="flex items-start">
                  <div
                    className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                    style={{ background: '#06b6d4' }}
                  />
                  <span className="text-gray-400">
                    Implementing high-performance solutions using modern technologies and best practices
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Highlights */}
          <div className={`grid gap-4 ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
            {about.highlights.map((highlight, index) => (
              <Card
                key={index}
                className="p-6 transition-all duration-300 hover:scale-105"
                style={{
                  background: 'rgba(30, 41, 59, 0.5)',
                  border: '1px solid rgba(51, 65, 85, 0.5)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <h3 className="text-lg font-semibold text-cyan-400 mb-2">
                  {highlight.title}
                </h3>
                <p className="text-gray-400 text-sm">{highlight.subtitle}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
