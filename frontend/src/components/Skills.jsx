import React, { useEffect, useRef, useState } from 'react';
import { Server, Code, Database, Cloud, Blocks } from 'lucide-react';
import { portfolioData } from '../utils/mockData';

const Skills = () => {
  const { skills } = portfolioData;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);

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
      gradient: 'from-[#00ff88] to-[#00d4ff]'
    },
    {
      title: 'Frontend',
      icon: Code,
      skills: skills.frontend,
      gradient: 'from-[#ff0080] to-[#7928ca]'
    },
    {
      title: 'Database',
      icon: Database,
      skills: skills.database,
      gradient: 'from-[#00d4ff] to-[#7928ca]'
    },
    {
      title: 'DevOps',
      icon: Cloud,
      skills: skills.devops,
      gradient: 'from-[#7928ca] to-[#ff0080]'
    },
    {
      title: 'APIs',
      icon: Blocks,
      skills: skills.apis,
      gradient: 'from-[#00ff88] to-[#ff0080]'
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="relative">
      {/* Gradient Mesh */}
      <div className="gradient-mesh">
        <div className="gradient-blob blob-2" style={{ top: '30%', left: '30%' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Tech Stack</h2>
          <p>Technologies I use to build exceptional products</p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-12">
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <div
                key={catIndex}
                className={`${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${catIndex * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                  >
                    <Icon size={32} className="text-black" />
                  </div>
                  <h3 className="text-3xl font-bold text-white">{category.title}</h3>
                </div>

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      onMouseEnter={() => setHoveredSkill(`${catIndex}-${skillIndex}`)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="glass-card px-6 py-3 rounded-xl cursor-pointer transition-all duration-300"
                      style={{
                        transform:
                          hoveredSkill === `${catIndex}-${skillIndex}`
                            ? 'translateY(-4px) scale(1.05)'
                            : 'translateY(0) scale(1)',
                        background:
                          hoveredSkill === `${catIndex}-${skillIndex}`
                            ? `linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(0, 212, 255, 0.1))`
                            : 'rgba(255, 255, 255, 0.05)',
                        borderColor:
                          hoveredSkill === `${catIndex}-${skillIndex}`
                            ? 'rgba(0, 255, 136, 0.3)'
                            : 'rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <span className="text-white font-medium mono">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Summary */}
        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
          style={{ animationDelay: '0.5s' }}
        >
          <div className="glass-card p-6 text-center">
            <div className="text-4xl font-bold gradient-text mb-2">
              {Object.values(skills).flat().length}+
            </div>
            <div className="text-sm text-white/50">Technologies</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-4xl font-bold gradient-text-alt mb-2">10+</div>
            <div className="text-sm text-white/50">Years Experience</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-4xl font-bold gradient-text mb-2">15+</div>
            <div className="text-sm text-white/50">Projects Delivered</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-4xl font-bold gradient-text-alt mb-2">8</div>
            <div className="text-sm text-white/50">Team Size Led</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
