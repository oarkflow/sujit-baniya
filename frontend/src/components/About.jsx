import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Rocket, Users, Heart } from 'lucide-react';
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

  const highlights = [
    {
      icon: Sparkles,
      title: about.highlights[0].title,
      subtitle: about.highlights[0].subtitle,
      color: 'from-[#00ff88] to-[#00d4ff]'
    },
    {
      icon: Rocket,
      title: about.highlights[1].title,
      subtitle: about.highlights[1].subtitle,
      color: 'from-[#ff0080] to-[#7928ca]'
    },
    {
      icon: Users,
      title: about.highlights[2].title,
      subtitle: about.highlights[2].subtitle,
      color: 'from-[#00d4ff] to-[#7928ca]'
    },
    {
      icon: Heart,
      title: about.highlights[3].title,
      subtitle: about.highlights[3].subtitle,
      color: 'from-[#00ff88] to-[#ff0080]'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="relative">
      {/* Gradient Mesh */}
      <div className="gradient-mesh">
        <div className="gradient-blob blob-2" style={{ top: '10%', right: '10%' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>About Me</h2>
          <p>Passionate about building scalable systems that make a difference</p>
        </div>

        {/* Bento Box Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Description - Large Card */}
          <div
            className={`md:col-span-8 glass-card p-8 md:p-12 ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}
            style={{ animationDelay: '0.1s' }}
          >
            <div className="space-y-6">
              <p className="text-2xl md:text-3xl font-semibold text-white/90 leading-relaxed">
                {about.description}
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-[#00ff88] to-[#00d4ff] rounded-full" />
              <div className="grid md:grid-cols-2 gap-4 mt-8">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  <p className="text-white/70">
                    Building scalable API endpoints and backend systems for complex applications
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00d4ff] mt-2 flex-shrink-0" />
                  <p className="text-white/70">
                    Architecting healthcare systems with focus on medical coding
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#ff0080] mt-2 flex-shrink-0" />
                  <p className="text-white/70">
                    Leading development teams and mentoring junior developers
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#7928ca] mt-2 flex-shrink-0" />
                  <p className="text-white/70">
                    Implementing high-performance solutions with modern technologies
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight Cards - Bento Style */}
          {/* Card 1 - Tall */}
          <div
            className={`md:col-span-4 md:row-span-2 glass-card p-8 group hover-lift ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}
            style={{ animationDelay: '0.2s' }}
          >
            <div className="h-full flex flex-col justify-between">
              <div
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
              >
                <Sparkles size={32} className="text-black" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {highlights[0].title}
                </h3>
                <p className="text-white/60">{highlights[0].subtitle}</p>
              </div>
            </div>
          </div>

          {/* Card 2 - Wide */}
          <div
            className={`md:col-span-6 glass-card p-8 group hover-lift ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
            style={{ animationDelay: '0.3s' }}
          >
            <div className="flex items-center gap-6">
              <div
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff0080] to-[#7928ca] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
              >
                <Rocket size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {highlights[1].title}
                </h3>
                <p className="text-white/60 text-sm">{highlights[1].subtitle}</p>
              </div>
            </div>
          </div>

          {/* Card 3 - Wide */}
          <div
            className={`md:col-span-6 glass-card p-8 group hover-lift ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
            style={{ animationDelay: '0.4s' }}
          >
            <div className="flex items-center gap-6">
              <div
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#7928ca] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
              >
                <Users size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {highlights[2].title}
                </h3>
                <p className="text-white/60 text-sm">{highlights[2].subtitle}</p>
              </div>
            </div>
          </div>

          {/* Card 4 - Square */}
          <div
            className={`md:col-span-4 glass-card p-8 group hover-lift ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
            style={{ animationDelay: '0.5s' }}
          >
            <div className="h-full flex flex-col justify-between">
              <div
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00ff88] to-[#ff0080] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
              >
                <Heart size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {highlights[3].title}
                </h3>
                <p className="text-white/60 text-sm">{highlights[3].subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
