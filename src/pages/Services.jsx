import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Check, ArrowRight } from 'lucide-react';
import fertilityImg from '../assets/fertility.png';
import obstetricsImg from '../assets/obstetrics.png';
import gynaecologyImg from '../assets/gynaecology.png';
import wellnessImg from '../assets/wellness.png';

const Services = () => {
  const services = [
    {
      title: "Fertility Treatment",
      description: "Comprehensive fertility evaluations and advanced treatments including IUI, IVF coordination, and PCOS management.",
      features: ["Advanced Follicular Monitoring", "Semen Analysis", "Ovulation Induction", "Counseling Support"],
      color: "bg-terracotta/5",
      image: fertilityImg
    },
    {
      title: "Obstetrics Care",
      description: "Dedicated support through every stage of pregnancy, ensuring the health of both mother and baby.",
      features: ["Prenatal Screenings", "High-Risk Pregnancy Care", "Postnatal Support", "Diet & Lifestyle Guidance"],
      color: "bg-sage/5",
      image: obstetricsImg
    },
    {
      title: "Gynaecology",
      description: "Expert treatment for all gynaecological concerns with a focus on minimally invasive solutions.",
      features: ["Menstrual Disorders", "Uterine Fibroids", "Endometriosis Care", "Cancer Screenings"],
      color: "bg-gray-100",
      image: gynaecologyImg
    },
    {
      title: "Women's Wellness",
      description: "Preventative healthcare and wellness programs designed specifically for women of all ages.",
      features: ["Puberty Education", "Menopause Management", "Standard Health Checkups", "Vaccinations"],
      color: "bg-ivory",
      image: wellnessImg
    }
  ];

  return (
    <div className="bg-ivory min-h-screen">
      <header className="py-24 px-6 md:px-12 text-center bg-white">
        <div className="max-w-4xl mx-auto">
          <span className="font-body text-xs uppercase tracking-[0.3em] text-terracotta mb-6 block">Our Expertise</span>
          <h1 className="text-5xl md:text-7xl font-heading mb-8">Specialised Care for Every <span className="italic">Stage of Life</span></h1>
          <p className="font-body text-gray-500 text-lg leading-relaxed">
            From childhood through motherhood and beyond, Magizh Medical Centre provides the specialized medical care and emotional support you need.
          </p>
        </div>
      </header>

      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-24">
          {services.map((service, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}>
              <div className="lg:w-1/2 w-full">
                <div className={`aspect-[4/3] ${service.color} border border-gray-100 overflow-hidden`}>
                  {service.image ? (
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-terracotta/10 font-heading text-9xl">{index + 1}</div>
                  )}
                </div>
              </div>
              <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-heading mb-6">{service.title}</h2>
                <p className="font-body text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {service.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center space-x-3 text-sm font-body text-gray-500">
                      <div className="w-1.5 h-1.5 bg-terracotta rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline">Learn More</Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ/Trust */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-12">
          <h2 className="text-3xl md:text-4xl font-heading">Why Choose Magizh?</h2>
          <div className="flex flex-wrap gap-8 justify-center">
            <div className="flex items-center space-x-3">
              <Check className="text-terracotta" />
              <span className="font-body text-sm uppercase tracking-widest text-gray-600">Advanced Tech</span>
            </div>
            <div className="flex items-center space-x-3">
              <Check className="text-terracotta" />
              <span className="font-body text-sm uppercase tracking-widest text-gray-600">Personal Care</span>
            </div>
            <div className="flex items-center space-x-3">
              <Check className="text-terracotta" />
              <span className="font-body text-sm uppercase tracking-widest text-gray-600">Proven Success</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
