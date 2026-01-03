import { useState, useEffect } from 'react';
import { Menu, X, Home, Info, Film, Briefcase, Mail, ArrowRight } from 'lucide-react';
import { baseUrl } from '../lib/base-url';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: `${baseUrl}/`, icon: Home },
    { name: 'ABOUT', href: `${baseUrl}/about`, icon: Info },
    { name: 'MOVIES', href: `${baseUrl}/movies`, icon: Film },
    { name: 'SERVICES', href: '#services', icon: Briefcase },
    { name: 'CONTACT', href: '#contact', icon: Mail }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg'
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href={`${baseUrl}/`} className="flex items-center group">
            <img 
              src={`${baseUrl}/logo.png`}
              alt="Friday Premiere Logo" 
              className="h-14 w-auto object-contain transform group-hover:scale-110 transition-transform"
              loading="eager"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-2 text-sm font-semibold text-gray-800 hover:text-purple-600 transition-colors relative group"
                >
                  <IconComponent className="w-4 h-4" />
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 via-white to-green-600 group-hover:w-full transition-all duration-300" />
                </a>
              );
            })}
          </div>

          {/* CTA Button - Desktop */}
          <a
            href="#contact"
            className="hidden lg:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 via-white to-green-600 hover:from-orange-600 hover:via-gray-100 hover:to-green-700 text-orange-900 rounded-lg font-bold border border-orange-200 transition-all transform hover:scale-105 shadow-lg shadow-orange-500/30"
          >
            GET STARTED
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-800 hover:text-purple-600 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-gray-200 px-4 py-6 space-y-4">
          {navLinks.map((link) => {
            const IconComponent = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 text-sm font-semibold text-gray-800 hover:text-purple-600 hover:translate-x-2 transition-all py-2"
              >
                <IconComponent className="w-5 h-5" />
                {link.name}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-orange-500 via-white to-green-600 hover:from-orange-600 hover:via-gray-100 hover:to-green-700 text-orange-900 rounded-lg font-bold border border-orange-200 transition-all"
          >
            GET STARTED
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </nav>
  );
}
