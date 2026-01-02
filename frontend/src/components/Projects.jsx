import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Filter } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { portfolioData } from '../utils/mockData';

const Projects = () => {
  const { projects } = portfolioData;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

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
    { value: 'all', label: 'All Projects' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'telecommunications', label: 'Telecom' },
    { value: 'media', label: 'Media' },
    { value: 'management', label: 'Management' },
    { value: 'mobile', label: 'Mobile' },
    { value: 'logistics', label: 'Logistics' },
    { value: 'personal', label: 'Personal' }
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 px-6"
      style={{ background: 'rgba(15, 23, 42, 0.5)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Projects & Work</h2>
          <p>Real projects from healthcare, telecommunications, and more</p>
        </div>

        {/* Category Filter */}
        <div className={`flex items-center justify-center mb-12 ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`}>
          <div className="flex items-center gap-2 mb-4">
            <Filter size={18} className="text-cyan-400" />
            <span className="text-gray-400 text-sm font-medium">Filter by:</span>
          </div>
        </div>
        <div className={`flex flex-wrap justify-center gap-3 mb-12 ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`}>
          {categories.map((category) => (
            <Button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              variant={selectedCategory === category.value ? 'default' : 'outline'}
              className={`transition-all duration-300 ${
                selectedCategory === category.value
                  ? 'bg-cyan-600 hover:bg-cyan-700 text-white'
                  : 'border-slate-600 text-gray-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className={`p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl group ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                backdropFilter: 'blur(10px)',
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Header */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300 leading-tight">
                    {project.title}
                  </h3>
                  <ExternalLink
                    size={18}
                    className="text-gray-500 group-hover:text-cyan-400 transition-colors duration-300 flex-shrink-0 ml-2"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                  <span className="font-medium text-cyan-400">{project.company}</span>
                  <span>•</span>
                  <span>{project.period}</span>
                </div>
                <Badge
                  className="text-xs"
                  style={{
                    background: 'rgba(6, 182, 212, 0.2)',
                    color: '#06b6d4',
                    border: '1px solid rgba(6, 182, 212, 0.3)'
                  }}
                >
                  {project.type}
                </Badge>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs font-medium rounded"
                    style={{
                      background: 'rgba(51, 65, 85, 0.5)',
                      color: '#94a3b8',
                      fontFamily: 'IBM Plex Mono'
                    }}
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span
                    className="px-2 py-1 text-xs font-medium rounded"
                    style={{
                      background: 'rgba(51, 65, 85, 0.5)',
                      color: '#94a3b8'
                    }}
                  >
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
