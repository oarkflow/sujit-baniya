import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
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
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission (frontend only)
    console.log('Form submitted:', formData);
    
    // Show success toast
    toast({
      title: 'Message Sent!',
      description: 'Thank you for reaching out. I will get back to you soon!',
      variant: 'default'
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personal.phone,
      href: `tel:${personal.phone}`
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personal.location,
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: personal.github,
      color: '#06b6d4'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: personal.linkedin,
      color: '#0891b2'
    }
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2>Get In Touch</h2>
          <p>I'm always interested in discussing new opportunities and collaborations</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className={`space-y-6 ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            <Card
              className="p-6"
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <h3 className="text-xl font-semibold text-white mb-4">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  const content = (
                    <div className="flex items-start p-4 rounded-lg transition-all duration-300 hover:bg-slate-800/50">
                      <div
                        className="p-3 rounded-lg mr-4"
                        style={{
                          background: 'rgba(6, 182, 212, 0.1)',
                          border: '1px solid rgba(6, 182, 212, 0.2)'
                        }}
                      >
                        <Icon size={20} className="text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 mb-1">{info.label}</p>
                        <p className="text-white font-medium">{info.value}</p>
                      </div>
                    </div>
                  );

                  return info.href ? (
                    <a key={index} href={info.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={index}>{content}</div>
                  );
                })}
              </div>
            </Card>

            {/* Social Links */}
            <Card
              className="p-6"
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <h3 className="text-xl font-semibold text-white mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center p-4 rounded-lg transition-all duration-300 hover:scale-110"
                      style={{
                        background: 'rgba(6, 182, 212, 0.1)',
                        border: '1px solid rgba(6, 182, 212, 0.2)'
                      }}
                      aria-label={social.label}
                    >
                      <Icon size={24} style={{ color: social.color }} />
                    </a>
                  );
                })}
              </div>
            </Card>

            {/* Availability */}
            <Card
              className="p-6"
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <h3 className="text-xl font-semibold text-white mb-3">Available For</h3>
              <ul className="space-y-2">
                <li className="flex items-start text-sm text-gray-300">
                  <span className="text-cyan-400 mr-2">•</span>
                  Senior PHP development positions
                </li>
                <li className="flex items-start text-sm text-gray-300">
                  <span className="text-cyan-400 mr-2">•</span>
                  System architecture consulting
                </li>
                <li className="flex items-start text-sm text-gray-300">
                  <span className="text-cyan-400 mr-2">•</span>
                  Healthcare & medical coding projects
                </li>
                <li className="flex items-start text-sm text-gray-300">
                  <span className="text-cyan-400 mr-2">•</span>
                  API development and microservices
                </li>
                <li className="flex items-start text-sm text-gray-300">
                  <span className="text-cyan-400 mr-2">•</span>
                  Team leadership and mentoring
                </li>
              </ul>
            </Card>
          </div>

          {/* Contact Form */}
          <div className={`${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
            <Card
              className="p-6"
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <h3 className="text-xl font-semibold text-white mb-4">Send Me a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="bg-slate-800/50 border-slate-600 text-white placeholder-gray-500 focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="bg-slate-800/50 border-slate-600 text-white placeholder-gray-500 focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    required
                    rows={6}
                    className="bg-slate-800/50 border-slate-600 text-white placeholder-gray-500 focus:border-cyan-500 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 text-base font-medium transition-all duration-300 hover:scale-105"
                >
                  <Send className="mr-2" size={18} />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
