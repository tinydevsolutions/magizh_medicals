import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-ivory min-h-screen">
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-body text-xs uppercase tracking-[0.3em] text-terracotta mb-6 block">Get in Touch</span>
              <h1 className="text-5xl md:text-7xl font-heading mb-10">We're Here <br /><span className="italic">to Help.</span></h1>
              
              <div className="space-y-10 mt-16">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center text-terracotta shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-widest text-gray-500 mb-1">Call Us</p>
                    <p className="font-heading text-xl text-gray-800">+91 95009 32414</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center text-terracotta shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-widest text-gray-500 mb-1">Email Us</p>
                    <p className="font-heading text-xl text-gray-800">care@magizhmedics.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center text-terracotta shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-widest text-gray-500 mb-1">Visit Us</p>
                    <p className="font-heading text-xl text-gray-800 max-w-xs leading-tight">
                      Pollachi Town, Coimbatore District, Tamil Nadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center text-terracotta shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-widest text-gray-500 mb-1">Hours</p>
                    <p className="font-heading text-xl text-gray-800">Mon - Sat: 9:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form Placeholder / Appointment Detail */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-12 border border-gray-50 shadow-2xl relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-sage/5 -z-10"></div>
              <h3 className="font-heading text-3xl mb-8">Online Appointment</h3>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400">Full Name</label>
                    <input type="text" className="w-full border-b border-gray-200 py-3 outline-none focus:border-terracotta transition-colors font-body text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400">Phone Number</label>
                    <input type="tel" className="w-full border-b border-gray-200 py-3 outline-none focus:border-terracotta transition-colors font-body text-sm" />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400">Preferred Department</label>
                  <select className="w-full border-b border-gray-200 py-3 outline-none focus:border-terracotta transition-colors font-body text-sm bg-transparent appearance-none">
                    <option>Obstetrics</option>
                    <option>Fertility</option>
                    <option>Gynaecology</option>
                    <option>General Wellness</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400">Message (Optional)</label>
                  <textarea rows="4" className="w-full border-b border-gray-200 py-3 outline-none focus:border-terracotta transition-colors font-body text-sm resize-none"></textarea>
                </div>

                <Button className="w-full mt-4">Submit Request</Button>
                <p className="text-[10px] text-gray-400 font-body text-center mt-6 uppercase tracking-widest">
                  We will contact you within 24 hours to confirm.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] grayscale opacity-50 relative bg-gray-200 flex items-center justify-center">
        <p className="font-heading text-2xl text-gray-400 italic">Interactive Map Coming Soon</p>
      </section>
    </div>
  );
};

export default Contact;
