import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import heroImg from '../assets/hero.png';
import fertilityImg from '../assets/fertility.png';
import { Check, Star, ArrowRight } from 'lucide-react';

const Home = () => {
  const testimonials = [
    { quote: "After a long journey, we finally found hope with Dr. Sumala. The care and positivity during our fertility treatment meant everything. Highly recommend.", name: "Priya M.", loc: "Pollachi" },
    { quote: "Dr. Sumala mam was incredibly caring throughout my pregnancy. I felt a great sense of trust, and my experience was both smooth and joyful.", name: "Kavitha R.", loc: "Coimbatore" },
    { quote: "I've visited larger hospitals like Apollo, but the practical knowledge and expertise here was superior. One of the best doctors I have ever met.", name: "Meena S.", loc: "Pollachi" },
    { quote: "Best hospital in Pollachi for pregnant women. The staff and Dr. Sumala's friendly manner and care made every visit comfortable.", name: "Deepa T.", loc: "Udumalpet" }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <span className="font-body text-xs uppercase tracking-[0.3em] text-terracotta mb-6 block">
              Expert Women's Care in Pollachi
            </span>
            <h1 className="text-5xl md:text-7xl font-heading text-gray-900 leading-[1.1] mb-8">
              Trust in Every <br />
              <span className="italic text-terracotta">New Beginning.</span>
            </h1>
            <p className="font-body text-gray-600 text-lg mb-10 max-w-lg leading-relaxed">
              Dr. Sumala Kaushik provides compassionate, world-class care in obstetrics, fertility, and women’s wellness. Experience healthcare that feels personal.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button>Book an Appointment</Button>
              <Button variant="outline">Explore Services</Button>
            </div>
            
            <div className="mt-12 flex items-center space-x-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-ivory bg-sage overflow-hidden flex items-center justify-center text-ivory text-[10px]">
                    User
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-terracotta">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">
                  5.0 Rating (150+ Reviews)
                </p>
              </div>
            </div>
          </motion.div>

          {/* Asymmetric Image Layout */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-[4/5] overflow-hidden shadow-2xl z-10"
            >
              <img 
                src={heroImg} 
                alt="Magizh Medical Centre Interior" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-sage/10 -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 border-l border-b border-terracotta/20 -z-10"></div>
          </div>
        </div>
      </section>

      {/* Diagonal Divider Section */}
      <section className="relative py-32 bg-white skew-y-[-2deg] origin-top-left -mt-10 overflow-hidden z-20">
        <div className="skew-y-[2deg] max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="border-l border-terracotta/20 pl-8">
            <h3 className="font-heading text-2xl mb-4">Obstetrics</h3>
            <p className="text-sm text-gray-500 mb-4 font-body leading-relaxed">
              Comprehensive prenatal and postnatal care ensuring a safe and joyful journey to motherhood.
            </p>
            <ul className="text-sm text-gray-600 mb-6 space-y-2">
              <li className="flex items-start"><Check size={16} className="text-terracotta mr-2 mt-0.5 shrink-0" />High-Risk Pregnancy Care</li>
              <li className="flex items-start"><Check size={16} className="text-terracotta mr-2 mt-0.5 shrink-0" />Advanced Fetal Monitoring</li>
            </ul>
            <a href="/services" className="text-terracotta text-xs uppercase tracking-widest flex items-center hover:translate-x-2 transition-transform">
              Learn More <ArrowRight size={14} className="ml-2" />
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6, delay: 0.2 }} className="border-l border-terracotta/20 pl-8">
            <h3 className="font-heading text-2xl mb-4">Fertility</h3>
            <p className="text-sm text-gray-500 mb-4 font-body leading-relaxed">
              Advanced fertility treatments with a personal touch, helping families grow with science and hope.
            </p>
            <ul className="text-sm text-gray-600 mb-6 space-y-2">
              <li className="flex items-start"><Check size={16} className="text-terracotta mr-2 mt-0.5 shrink-0" />IUI & IVF Coordination</li>
              <li className="flex items-start"><Check size={16} className="text-terracotta mr-2 mt-0.5 shrink-0" />PCOS & Hormonal Care</li>
            </ul>
            <a href="/fertility" className="text-terracotta text-xs uppercase tracking-widest flex items-center hover:translate-x-2 transition-transform">
              Learn More <ArrowRight size={14} className="ml-2" />
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6, delay: 0.4 }} className="border-l border-terracotta/20 pl-8">
            <h3 className="font-heading text-2xl mb-4">Gynaecology</h3>
            <p className="text-sm text-gray-500 mb-4 font-body leading-relaxed">
              Expert care for women at every stage of life, from adolescence to menopause and beyond.
            </p>
            <ul className="text-sm text-gray-600 mb-6 space-y-2">
              <li className="flex items-start"><Check size={16} className="text-terracotta mr-2 mt-0.5 shrink-0" />Minimally Invasive Surgeries</li>
              <li className="flex items-start"><Check size={16} className="text-terracotta mr-2 mt-0.5 shrink-0" />Preventative Health Checkups</li>
            </ul>
            <a href="/services" className="text-terracotta text-xs uppercase tracking-widest flex items-center hover:translate-x-2 transition-transform">
              Learn More <ArrowRight size={14} className="ml-2" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Fertility Focus Section */}
      <section className="py-24 bg-ivory overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-20">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="lg:w-1/2 order-2 lg:order-1">
            <div className="relative p-4 border border-terracotta/10">
              <img src={fertilityImg} alt="Fertility Care" className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700 shadow-xl" />
              <div className="absolute -bottom-8 -right-8 bg-terracotta p-8 text-ivory hidden md:block">
                <p className="font-heading text-4xl">15+</p>
                <p className="text-[10px] uppercase tracking-widest">Years Experience</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="lg:w-1/2 order-1 lg:order-2">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-terracotta mb-6 block">Specialised Expertise</span>
            <h2 className="text-4xl md:text-5xl font-heading mb-8 leading-tight">
              Leading Fertility <br />Consultant in Pollachi
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed font-body">
              Magizh Medical Centre stands out for its high success rates and patient-centric fertility protocols. We understand the emotional journey of fertility treatment and provide a supportive, warm environment.
            </p>
            <ul className="space-y-4 mb-10 font-body text-sm text-gray-700">
              <li className="flex items-center space-x-3">
                <Check size={18} className="text-terracotta" />
                <span>IVF & IUI Advanced Treatments</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check size={18} className="text-terracotta" />
                <span>PCOS Management & Wellness</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check size={18} className="text-terracotta" />
                <span>High-Risk Pregnancy Care</span>
              </li>
            </ul>
            <Button variant="secondary">Meet Dr. Sumala Kaushik</Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white border-y border-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gray-500 mb-6 block">Patient Stories</span>
            <h2 className="text-4xl md:text-5xl font-heading mb-16">Loved by Families.</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-50px" }} 
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="p-10 border border-gray-100 bg-ivory/30 text-left hover:border-terracotta/20 hover:bg-ivory/80 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex text-terracotta mb-6">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-600 italic font-body mb-8 leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>
                <div>
                  <p className="font-heading text-lg text-gray-900">{t.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{t.loc} • Verified Patient</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-terracotta">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-black/5 -skew-x-12 transition-transform duration-1000 transform hover:-translate-x-4"></div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center text-ivory">
          <h2 className="text-4xl md:text-6xl font-heading mb-8">Start Your Journey Today</h2>
          <p className="font-body text-ivory/80 text-lg mb-12 max-w-2xl mx-auto">
            Book a consultation with Dr. Sumala Kaushik and experience the difference of personalized, compassionate women's healthcare.
          </p>
          <div className="flex justify-center space-x-4">
            <a href="tel:+919500932414" className="bg-ivory text-terracotta px-10 py-4 text-xs font-body uppercase tracking-[0.2em] hover:bg-white hover:scale-105 transition-all inline-block">
              Call Now: +91 95009 32414
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
