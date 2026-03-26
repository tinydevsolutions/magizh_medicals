import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex flex-col mb-6">
            <span className="font-heading text-3xl tracking-tight text-terracotta leading-none">
              Magizh
            </span>
            <span className="font-body text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">
              Medical Centre
            </span>
            <span className="font-body text-xs text-terracotta/70 font-medium">
              மகிழ் மருத்துவ மையம்
            </span>
          </Link>
          <p className="font-body text-sm text-gray-500 leading-relaxed max-w-xs">
            Pollachi's leading women's health and fertility centre. Dedicated to compassionate care and clinical excellence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-lg mb-6 text-gray-800">Quick Links</h4>
          <ul className="space-y-4 font-body text-sm text-gray-500 uppercase tracking-widest">
            <li><Link to="/about" className="hover:text-terracotta transition-colors">About Dr. Sumala</Link></li>
            <li><Link to="/services" className="hover:text-terracotta transition-colors">Services</Link></li>
            <li><Link to="/fertility" className="hover:text-terracotta transition-colors">Fertility Care</Link></li>
            <li><Link to="/contact" className="hover:text-terracotta transition-colors">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-heading text-lg mb-6 text-gray-800">Contact</h4>
          <ul className="space-y-4 font-body text-sm text-gray-500">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-terracotta shrink-0" />
              <span>Pollachi Town, Tamil Nadu, India</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-terracotta shrink-0" />
              <span>+91 95009 32414</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-terracotta shrink-0" />
              <span>care@magizhmedics.com</span>
            </li>
          </ul>
        </div>

        {/* Social & Timings */}
        <div>
          <h4 className="font-heading text-lg mb-6 text-gray-800">Hours</h4>
          <ul className="space-y-2 font-body text-sm text-gray-500 mb-6">
            <li className="flex justify-between">
              <span>Mon - Sat</span>
              <span>9:00 AM - 8:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sun</span>
              <span>By Appointment</span>
            </li>
          </ul>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-400 hover:border-terracotta hover:text-terracotta transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-400 hover:border-terracotta hover:text-terracotta transition-all">
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-widest text-gray-400">
        <p>© 2026 Magizh Medical Centre. All Rights Reserved.</p>
        <div className="flex space-x-8">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
