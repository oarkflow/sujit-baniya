import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { portfolioData } from '../utils/mockData';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const { personal } = portfolioData;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: 'Message Sent! ✨',
      description: 'Thank you for reaching out. I will get back to you soon!',
      variant: 'default'
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}`, gradient: 'from-[#00ff88] to-[#00d4ff]' },
    { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}`, gradient: 'from-[#ff0080] to-[#7928ca]' },
    { icon: MapPin, label: 'Location', value: personal.location, href: null, gradient: 'from-[#00d4ff] to-[#7928ca]' }
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative">
      {/* Gradient Mesh */}
      <div className="gradient-mesh">
        <div className="gradient-blob blob-1" style={{ bottom: '20%', right: '20%' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`section-header text-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Let's Work Together</h2>
          <p>Have a project in mind? Let's discuss how I can help bring it to life</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`space-y-6 ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            {/* Info Cards */}
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = (
                <div className="glass-card p-6 flex items-start gap-4 hover-lift group">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${info.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white/50 mb-1 mono">{info.label.toUpperCase()}</p>
                    <p className="text-white font-medium text-lg">{info.value}</p>
                  </div>
                </div>
              );

              return info.href ? (
                <a key={index} href={info.href}>
                  {content}
                </a>
              ) : (
                <div key={index}>{content}</div>
              );
            })}

            {/* Social Links */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles size={20} className="text-[#00ff88]" />
                Connect With Me
              </h3>
              <div className="flex gap-4">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-4 rounded-xl bg-gradient-to-br from-[#00ff88]/10 to-[#00d4ff]/10 border border-[#00ff88]/20 hover:border-[#00ff88]/50 transition-all hover:scale-105"
                  aria-label="GitHub"
                >
                  <Github size={24} className="text-[#00ff88]" />
                  <span className="font-medium text-white">GitHub</span>
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-4 rounded-xl bg-gradient-to-br from-[#00d4ff]/10 to-[#7928ca]/10 border border-[#00d4ff]/20 hover:border-[#00d4ff]/50 transition-all hover:scale-105"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} className="text-[#00d4ff]" />
                  <span className="font-medium text-white">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold text-white mb-4">Available For</h3>
              <ul className="space-y-3">
                {[
                  'Senior PHP development positions',
                  'System architecture consulting',
                  'Healthcare & medical coding projects',
                  'API development and microservices',
                  'Team leadership and mentoring'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-white/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2 mono">
                    YOUR NAME
                  </label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[#00ff88] h-12"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2 mono">
                    YOUR EMAIL
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[#00ff88] h-12"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2 mono">
                    YOUR MESSAGE
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    rows={6}
                    className="bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[#00ff88] resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-black font-semibold py-6 text-lg hover:shadow-2xl hover:shadow-[#00ff88]/50 transition-all duration-300 hover:scale-105"
                >
                  <Send className="mr-2" size={20} />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
