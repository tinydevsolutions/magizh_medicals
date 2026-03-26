import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Fertility', path: '/fertility' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-ivory/95 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center relative z-50">
        <Link to="/" className="flex flex-col">
          <span className="font-heading text-2xl md:text-3xl tracking-tight text-terracotta leading-none">
            Magizh
          </span>
          <div className="flex flex-col md:flex-row md:items-baseline md:space-x-2">
            <span className="font-body text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Medical Centre
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-body text-sm uppercase tracking-widest transition-colors hover:text-terracotta ${
                location.pathname === link.path ? 'text-terracotta border-b border-terracotta/30' : 'text-gray-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="tel:+919500932414" 
            className="flex items-center space-x-2 bg-terracotta text-ivory px-6 py-3 text-xs uppercase tracking-widest hover:bg-terracotta/90 transition-all"
          >
            <Phone size={14} />
            <span>Book Appointment</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-ivory z-40 flex flex-col items-center justify-center space-y-8 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="font-heading text-4xl text-gray-800 hover:text-terracotta transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="tel:+919500932414" 
            className="bg-terracotta text-ivory px-10 py-4 text-sm uppercase tracking-widest mt-4"
          >
            Call +91 95009 32414
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
