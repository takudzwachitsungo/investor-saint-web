import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  TrendingUpIcon,
  MonitorIcon,
  BriefcaseIcon,
  DollarSignIcon,
  ArrowRightIcon } from
'lucide-react';
const services = [
{
  num: '01',
  icon: TrendingUpIcon,
  label: 'Investment Advisory',
  desc: 'Strategic investment planning and portfolio management tailored to your financial goals and risk appetite.',
  features: [
  'Portfolio diversification',
  'Risk assessment & management',
  'Market analysis & research',
  'Retirement planning',
  'Alternative investments'],

  image:
  'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=700&q=80'
},
{
  num: '02',
  icon: MonitorIcon,
  label: 'Digital Solutions',
  desc: 'Cutting-edge digital transformation to modernize your operations and unlock new revenue streams.',
  features: [
  'Digital strategy consulting',
  'Enterprise software',
  'Process automation',
  'Data analytics',
  'Cybersecurity advisory'],

  image:
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80'
},
{
  num: '03',
  icon: BriefcaseIcon,
  label: 'Business Consulting',
  desc: 'Expert consulting to navigate complex challenges, optimize operations, and accelerate sustainable growth.',
  features: [
  'Business strategy',
  'Operational efficiency',
  'Market entry strategies',
  'Corporate governance',
  'M&A advisory'],

  image:
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80'
},
{
  num: '04',
  icon: DollarSignIcon,
  label: 'Wealth Management',
  desc: 'Comprehensive wealth preservation and growth strategies for high-net-worth individuals and family offices.',
  features: [
  'Estate planning',
  'Tax optimization',
  'Generational wealth transfer',
  'Philanthropic planning',
  'Private equity access'],

  image:
  'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=700&q=80'
}];

export function Products() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-60px'
  });
  return (
    <section id="products" className="bg-canvas py-28 px-6 lg:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={
          inView ?
          {
            opacity: 1,
            y: 0
          } :
          {}
          }
          transition={{
            duration: 0.5
          }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">

          <div>
            <p className="font-inter text-xs text-accent uppercase tracking-widest mb-4">
              Services
            </p>
            <h2
              className="font-inter font-black text-accent leading-[0.95] tracking-tightest"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 5rem)'
              }}>

              What we do.
            </h2>
          </div>
          <p className="font-inter text-base text-muted max-w-sm leading-relaxed">
            Comprehensive solutions designed for African enterprises and
            individuals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: service list */}
          <div className="lg:col-span-2 flex flex-col gap-1">
            {services.map((s, i) =>
            <button
              key={s.label}
              onClick={() => setActive(i)}
              className={`group flex items-center justify-between p-5 rounded-2xl text-left transition-all duration-200 ${active === i ? 'bg-accent text-white' : 'bg-card text-ink hover:bg-card/80'}`}>

                <div className="flex items-center gap-4">
                  <span
                  className={`font-inter text-xs ${active === i ? 'text-white/50' : 'text-muted'}`}>

                    {s.num}
                  </span>
                  <span className="font-inter font-semibold text-sm">
                    {s.label}
                  </span>
                </div>
                <ArrowRightIcon
                size={16}
                className={`transition-transform duration-200 ${active === i ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'}`} />

              </button>
            )}
          </div>

          {/* Right: detail panel */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{
                  opacity: 0,
                  y: 12
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{
                  opacity: 0,
                  y: -12
                }}
                transition={{
                  duration: 0.25
                }}
                className="bg-card rounded-3xl overflow-hidden h-full">

                <img
                  src={services[active].image}
                  alt={services[active].label}
                  className="w-full h-52 object-cover" />

                <div className="p-8">
                  <h3 className="font-inter font-bold text-accent text-2xl mb-3">
                    {services[active].label}
                  </h3>
                  <p className="font-inter text-sm text-muted leading-relaxed mb-6">
                    {services[active].desc}
                  </p>
                  <ul className="space-y-2">
                    {services[active].features.map((f) =>
                    <li
                      key={f}
                      className="flex items-center gap-3 font-inter text-sm text-ink">

                        <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        {f}
                      </li>
                    )}
                  </ul>
                  <a
                    href="#cta"
                    className="inline-block mt-8 font-inter text-sm font-medium text-white bg-accent rounded-full px-7 py-3 hover:bg-[#1565a0] transition-colors">

                    Get started
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>);

}