import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { portfolioData } from '../utils/mockData';

const Projects = () => {
  const { projects } = portfolioData;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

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

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'telecommunications', label: 'Telecom' },
    { value: 'media', label: 'Media' },
    { value: 'personal', label: 'Personal' }
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" ref={sectionRef} className="relative">
      {/* Gradient Mesh */}
      <div className="gradient-mesh">
        <div className="gradient-blob blob-3" style={{ top: '20%', right: '20%' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Featured Work</h2>
          <p>Real-world projects from healthcare to telecommunications</p>
        </div>

        {/* Category Filter Pills */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-16 ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          {categories.map((category) => (
            <Button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.value
                  ? 'bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-black hover:shadow-lg hover:shadow-[#00ff88]/50'
                  : 'glass-card text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`break-inside-avoid ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div
                className="glass-card p-6 group cursor-pointer relative overflow-hidden"
                style={{
                  transform: hoveredProject === project.id ? 'translateY(-8px)' : 'translateY(0)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                {/* Gradient Overlay on Hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 255, 136, 0.05), rgba(0, 212, 255, 0.05))'
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00ff88] transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-white/50 mb-3">
                        <span className="font-medium text-[#00d4ff]">{project.company}</span>
                        <span>•</span>
                        <span>{project.period}</span>
                      </div>
                    </div>
                    <ExternalLink
                      size={20}
                      className="text-white/30 group-hover:text-[#00ff88] transition-colors flex-shrink-0"
                    />
                  </div>

                  {/* Badge */}
                  <Badge
                    className="mb-4"
                    style={{
                      background: 'rgba(0, 255, 136, 0.1)',
                      border: '1px solid rgba(0, 255, 136, 0.2)',
                      color: '#00ff88'
                    }}
                  >
                    {project.type}
                  </Badge>

                  {/* Description */}
                  <p className="text-white/70 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs font-medium rounded-lg mono"
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: 'rgba(255, 255, 255, 0.6)',
                          border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span
                        className="px-3 py-1 text-xs font-medium rounded-lg mono flex items-center gap-1"
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: 'rgba(255, 255, 255, 0.6)',
                          border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        <Sparkles size={12} />
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-white/50">No projects found in this category</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
