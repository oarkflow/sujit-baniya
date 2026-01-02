import React, { useEffect, useRef, useState } from 'react';
import { Card } from './ui/card';
import { Server, Code, Database, Cloud, Blocks } from 'lucide-react';
import { portfolioData } from '../utils/mockData';

const Skills = () => {
  const { skills } = portfolioData;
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

  const skillCategories = [
    {
      title: 'Backend',
      icon: Server,
      skills: skills.backend,
      color: '#06b6d4'
    },
    {
      title: 'Frontend',
      icon: Code,
      skills: skills.frontend,
      color: '#0891b2'
    },
    {
      title: 'Database',
      icon: Database,
      skills: skills.database,
      color: '#06b6d4'
    },
    {
      title: 'DevOps & Tools',
      icon: Cloud,
      skills: skills.devops,
      color: '#0891b2'
    },
    {
      title: 'APIs & Integration',
      icon: Blocks,
      skills: skills.apis,
      color: '#06b6d4'
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Technical Skills</h2>
          <p>Technologies and tools I work with on a daily basis</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className={`p-6 transition-all duration-300 hover:scale-105 group ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
                style={{
                  background: 'rgba(30, 41, 59, 0.5)',
                  border: '1px solid rgba(51, 65, 85, 0.5)',
                  backdropFilter: 'blur(10px)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Icon & Title */}
                <div className="flex items-center mb-4">
                  <div
                    className="p-3 rounded-lg mr-3"
                    style={{
                      background: `rgba(6, 182, 212, 0.1)`,
                      border: `1px solid rgba(6, 182, 212, 0.2)`
                    }}
                  >
                    <Icon size={24} style={{ color: category.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105"
                      style={{
                        background: 'rgba(51, 65, 85, 0.5)',
                        color: '#cbd5e1',
                        border: '1px solid rgba(71, 85, 105, 0.5)',
                        fontFamily: 'IBM Plex Mono'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
