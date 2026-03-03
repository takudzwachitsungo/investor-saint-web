import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserIcon, BriefcaseIcon, Building2Icon, ArrowRightIcon } from 'lucide-react';

const personas = [
  {
    id: 'individuals',
    title: 'Individuals & Families',
    icon: UserIcon,
    description: 'Protecting and growing generational wealth with personalized, risk-adjusted financial strategies.',
    features: [
      'Comprehensive Wealth Management',
      'Retirement & Education Planning',
      'Offshore Investment Structuring',
      'Estate & Legacy Planning'
    ],
    cta: 'Secure Your Future',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80',
    color: 'from-accent to-blue-600'
  },
  {
    id: 'smes',
    title: 'Entrepreneurs & SMEs',
    icon: BriefcaseIcon,
    description: 'Scaling fast-growing African businesses through digital transformation and strategic financial structuring.',
    features: [
      'Business Valuation & Exit Strategy',
      'Digital Transformation Journeys',
      'Cash Flow Optimization',
      'Capital Raising Advisory'
    ],
    cta: 'Scale Your Business',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?w=800&q=80',
    color: 'from-indigo-600 to-accent'
  },
  {
    id: 'corporate',
    title: 'Corporate Institutions',
    icon: Building2Icon,
    description: 'Institutional-grade advisory for large-scale enterprises navigating complex market dynamics across Africa.',
    features: [
      'Corporate Finance Restructuring',
      'Institutional Treasury Management',
      'Employee Benefit Solutions',
      'Macro-economic Risk Assessment'
    ],
    cta: 'Transform Your Enterprise',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    color: 'from-slate-800 to-ink'
  }
];

export function WhoWeServe() {
  const [activeTab, setActiveTab] = useState(personas[0].id);

  const activePersona = personas.find(p => p.id === activeTab)!;

  return (
    <section id="who-we-serve" className="bg-canvas py-32 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/2 w-full max-w-7xl h-full -translate-x-1/2 pointer-events-none mix-blend-multiply opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-accent rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400 rounded-full blur-[150px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-inter text-xs text-accent uppercase tracking-widest mb-4 font-bold"
          >
            Who We Serve
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-inter font-black text-ink text-[2.5rem] md:text-[3.5rem] leading-[1.05] tracking-tightest mb-6"
          >
            Tailored solutions for <br />
            <span className="text-accent">every stage of growth.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-inter text-muted text-lg"
          >
            We don't believe in one-size-fits-all. Select your profile below to see how InvestorSaint's expertise aligns with your specific financial goals.
          </motion.p>
        </div>

        {/* Interactive Tabs */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 mb-16">
          {personas.map((persona) => {
            const isActive = activeTab === persona.id;
            const Icon = persona.icon;
            return (
              <button
                key={persona.id}
                onClick={() => setActiveTab(persona.id)}
                className={`relative px-6 py-4 rounded-full font-inter text-sm font-semibold transition-colors duration-300 flex items-center gap-2
                  ${isActive ? 'text-white' : 'text-ink/60 hover:text-ink hover:bg-ink/5'}
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabBackground"
                    className="absolute inset-0 bg-ink rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon size={18} className={isActive ? 'text-accent' : 'text-ink/40'} />
                  {persona.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Content Area */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-card rounded-[2.5rem] p-4 lg:p-8 shadow-2xl border border-white/20 glass-panel"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
                
                {/* Text Content */}
                <div className="p-8 lg:p-12 order-2 lg:order-1">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activePersona.color} flex items-center justify-center mb-8 shadow-lg`}>
                    <activePersona.icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-inter font-black text-ink text-3xl md:text-4xl leading-[1.1] tracking-tight mb-6">
                    {activePersona.title}
                  </h3>
                  <p className="font-inter text-ink/70 text-lg leading-relaxed mb-10">
                    {activePersona.description}
                  </p>
                  
                  <ul className="space-y-4 mb-12">
                    {activePersona.features.map((feature, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + (idx * 0.1) }}
                        className="flex items-center gap-3 font-inter text-ink/80 font-medium"
                      >
                        <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                          <ArrowRightIcon size={12} strokeWidth={3} />
                        </div>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  <button className="flex items-center gap-2 font-inter font-bold text-white bg-ink px-8 py-4 rounded-full hover:bg-accent transition-colors duration-300 group">
                    {activePersona.cta}
                    <ArrowRightIcon size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Hero Image */}
                <div className="relative h-64 lg:h-full min-h-[400px] rounded-[2rem] overflow-hidden order-1 lg:order-2 shadow-inner">
                  <motion.div 
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  >
                    <img 
                      src={activePersona.image} 
                      alt={activePersona.title}
                      className="w-full h-full object-cover"
                    />
                    {/* Gradient Overlay for blending */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${activePersona.color} mix-blend-multiply opacity-40`} />
                    <div className="absolute inset-0 bg-gradient-to-r from-card/80 to-transparent lg:hidden" />
                  </motion.div>
                </div>
                
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
