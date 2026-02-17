'use client';

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Fixed Background */}
      <div 
        className="fixed inset-0 -z-10 fixed-bg"
        style={{
          backgroundImage: 'url(/background.svg)',
          opacity: 0.05
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Image src="/takemore_logo_1.png" alt="TakeMore Logo" width={150} height={50} className="h-12 w-auto" />
          <div className="flex gap-8">
            <a href="#home" className="text-gray-700 hover:text-[#63AB45] transition-colors">Home</a>
            <a href="#services" className="text-gray-700 hover:text-[#63AB45] transition-colors">Services</a>
            <a href="#about" className="text-gray-700 hover:text-[#63AB45] transition-colors">About</a>
            <a href="#contact" className="text-gray-700 hover:text-[#63AB45] transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="opacity-0 animate-fadeInUp">
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Welcome to <span className="text-[#63AB45]">TakeMore</span>
            </h1>
          </div>
          <div className="opacity-0 animate-fadeInUp delay-200">
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Innovative solutions for your digital transformation journey. We deliver excellence in every project.
            </p>
          </div>
          <div className="opacity-0 animate-fadeInUp delay-300">
            <button className="bg-[#63AB45] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#52923a] transition-all transform hover:scale-105">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-screen py-20 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">
            Our <span className="text-[#63AB45]">Services</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '/web.svg', title: 'Web Development', desc: 'Modern, responsive websites built with cutting-edge technology' },
              { icon: '/ios.svg', title: 'Mobile Apps', desc: 'Native and cross-platform mobile applications' },
              { icon: '/uiux.svg', title: 'UI/UX Design', desc: 'Beautiful, intuitive designs that users love' },
              { icon: '/discovery.svg', title: 'Consulting', desc: 'Strategic guidance for your digital initiatives' },
              { icon: '/screen_editor.svg', title: 'Custom Solutions', desc: 'Tailored software solutions for your unique needs' },
              { icon: '/globe.svg', title: 'Digital Marketing', desc: 'Grow your online presence and reach' }
            ].map((service, i) => (
              <div 
                key={i}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-transparent hover:border-[#63AB45]"
              >
                <Image src={service.icon} alt={service.title} width={64} height={64} className="mb-4" />
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">
                About <span className="text-[#63AB45]">TakeMore</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                We are a team of passionate professionals dedicated to delivering innovative digital solutions. 
                With years of experience and a commitment to excellence, we help businesses transform their ideas into reality.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our green approach symbolizes growth, sustainability, and fresh perspectives in everything we do.
              </p>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#63AB45]">100+</div>
                  <div className="text-gray-600">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#63AB45]">50+</div>
                  <div className="text-gray-600">Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#63AB45]">5+</div>
                  <div className="text-gray-600">Years</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image 
                src="/take_more.png" 
                alt="TakeMore" 
                width={600} 
                height={400} 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-20 bg-gradient-to-br from-[#63AB45] to-[#52923a] text-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Get In Touch</h2>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full px-6 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full px-6 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
              />
            </div>
            <input 
              type="text" 
              placeholder="Subject" 
              className="w-full px-6 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
            />
            <textarea 
              placeholder="Your Message" 
              rows={6}
              className="w-full px-6 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors resize-none"
            />
            <button 
              type="submit"
              className="w-full bg-white text-[#63AB45] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2024 TakeMore. All rights reserved.</p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {scrollY > 300 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-[#63AB45] text-white p-4 rounded-full shadow-lg hover:bg-[#52923a] transition-all transform hover:scale-110 z-50"
        >
          ↑
        </button>
      )}
    </div>
  );
}
