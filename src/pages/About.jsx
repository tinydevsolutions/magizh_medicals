import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Award, Heart, Shield, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-ivory">
      {/* Intro Section */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-terracotta mb-6 block">The Person Behind Magizh</span>
            <h1 className="text-5xl md:text-7xl font-heading text-gray-900 leading-[1.1] mb-8">
              Dr. Sumala <br />
              <span className="italic text-terracotta font-serif">Kaushik</span>
            </h1>
            <p className="font-body text-gray-600 text-lg mb-8 leading-relaxed">
              With over 15 years of experience in Gynaecology and Obstetrics, Dr. Sumala Kaushik has dedicated her career to the wellness of women in Pollachi. Her approach combines advanced medical science with a deep, personal commitment to every patient's journey.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <p className="font-heading text-3xl text-terracotta">150+</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-500">5-Star Google Reviews</p>
              </div>
              <div>
                <p className="font-heading text-3xl text-terracotta">15+</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Years of Excellence</p>
              </div>
            </div>
            <Button>Get in Touch</Button>
          </div>
          <div className="relative">
            <div className="aspect-[3/4] bg-sage/10 relative overflow-hidden">
              {/* Using a placeholder for now since generation is failing */}
              <div className="absolute inset-0 flex items-center justify-center text-terracotta/20 flex-col p-12 text-center">
                <Users size={120} strokeWidth={0.5} />
                <p className="mt-4 font-heading text-xl italic ">Compassionate Care in Pollachi</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl max-w-xs">
              <p className="font-body text-xs italic text-gray-500">
                "My mission is to provide healthcare that women can trust, from the first consultation to the joy of motherhood."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white skew-y-[2deg] origin-right">
        <div className="-skew-y-[2deg] max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-10 bg-ivory/50">
            <Heart size={32} className="text-terracotta mb-6" />
            <h3 className="font-heading text-2xl mb-4">Patient-Centric</h3>
            <p className="text-sm text-gray-500 font-body leading-relaxed">
              We listen. Every woman's journey is unique, and we tailor our treatments to your specific needs and emotional well-being.
            </p>
          </div>
          <div className="p-10 bg-ivory/50">
            <Shield size={32} className="text-terracotta mb-6" />
            <h3 className="font-heading text-2xl mb-4">Clinical Excellence</h3>
            <p className="text-sm text-gray-500 font-body leading-relaxed">
              Following international protocols and maintaining the highest standards of safety and clinical hygiene.
            </p>
          </div>
          <div className="p-10 bg-ivory/50">
            <Award size={32} className="text-terracotta mb-6" />
            <h3 className="font-heading text-2xl mb-4">Integrity</h3>
            <p className="text-sm text-gray-500 font-body leading-relaxed">
              Honest consultations and transparent care. We believe in building lifelong relationships with our patients.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-heading mb-12">A Legacy of Care</h2>
          <p className="font-body text-gray-600 text-lg leading-relaxed mb-8">
            Dr. Sumala's clinic, Magizh Medical Centre, was founded on the principle of 'Magizh' (Happiness). We believe that the best healthcare outcomes happen when patients feel heard, respected, and comforted. 
          </p>
          <div className="w-20 h-[1px] bg-terracotta mx-auto mb-12"></div>
          <p className="font-heading text-2xl italic text-terracotta">
            "Your health is our greatest priority. Your happiness is our greatest success."
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
