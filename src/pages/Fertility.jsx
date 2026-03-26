import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import fertilityImg from '../assets/fertility.png';
import { Sparkles, Sun, Leaf, Activity } from 'lucide-react';

const Fertility = () => {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Specialty Banner */}
      <section className="relative py-32 bg-sage/10 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white opacity-20 skew-x-12"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
          >
            <span className="font-body text-xs uppercase tracking-[0.3em] text-terracotta mb-6 block">Specialty Focus</span>
            <h1 className="text-5xl md:text-7xl font-heading mb-8">Nurturing New <br /><span className="italic text-sage">Possibilities.</span></h1>
            <p className="font-body text-gray-600 text-lg leading-relaxed mb-10 max-w-lg">
              We understand that the road to parenthood is deeply personal. Magizh Medical Centre offers advanced fertility care with the warmth and sensitivity your journey deserves.
            </p>
            <Button variant="secondary">Book Fertility Consult</Button>
          </motion.div>
          <div className="relative">
             <div className="aspect-square bg-white p-4 shadow-2xl relative">
                <img src={fertilityImg} alt="Fertility Care" className="w-full h-full object-cover" />
                <div className="absolute -top-6 -right-6 p-8 bg-terracotta text-ivory text-center">
                   <p className="font-heading text-4xl">5.0</p>
                   <p className="text-[10px] uppercase tracking-widest">Patient Success</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-heading mb-6">Our Fertility Pathway</h2>
            <div className="w-20 h-1 bg-terracotta/20 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Ovulation Induction", icon: <Sun size={24} />, desc: "Medical support to stimulate natural egg production." },
              { title: "IUI Treatments", icon: <Leaf size={24} />, desc: "Intrauterine insemination under precise clinical monitoring." },
              { title: "PCOS Support", icon: <Activity size={24} />, desc: "Specialized endocrine care for hormonal balance." },
              { title: "Advanced IVF", icon: <Sparkles size={24} />, desc: "Coordination for cutting-edge reproductive technology." }
            ].map((step, idx) => (
              <div key={idx} className="p-8 border border-gray-100 hover:border-terracotta/30 transition-all duration-500 group">
                <div className="text-terracotta mb-6 group-hover:scale-110 transition-transform">{step.icon}</div>
                <h3 className="font-heading text-xl mb-4">{step.title}</h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-24 bg-ivory">
         <div className="max-w-3xl mx-auto text-center px-6">
            <p className="font-body text-gray-500 italic mb-8">
              "Every child is a miracle, and we are honored to be part of that miracle. At Magizh, we combine the best of medical tech with the comfort of family."
            </p>
            <p className="font-heading text-lg">Dr. Sumala Kaushik</p>
            <p className="text-[10px] uppercase tracking-widest text-terracotta mt-2">DGO, Fertility Consultant</p>
         </div>
      </section>
    </div>
  );
};

export default Fertility;
