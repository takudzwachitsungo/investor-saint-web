import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheckIcon, UsersIcon, GlobeIcon } from 'lucide-react';
export function CTASection() {
  const [email, setEmail] = useState('');
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-60px'
  });
  return (
    <section id="cta" className="bg-canvas py-28 px-6 lg:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 24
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
            duration: 0.6
          }}
          className="bg-accent rounded-3xl px-10 py-20 text-center">

          <p className="font-inter text-xs text-white/50 uppercase tracking-widest mb-6">
            Get Started
          </p>
          <h2
            className="font-inter font-black text-white leading-[0.95] tracking-tightest mb-6 mx-auto"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 6rem)',
              maxWidth: '800px'
            }}>

            Ready to create wealth?
          </h2>
          <p className="font-inter text-white/80 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
            Join 500+ clients who trust InvestorSaint to grow and protect their
            wealth across Africa.
          </p>

          {/* Email capture */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full font-inter text-sm text-ink bg-white/20 text-white placeholder-white/50 rounded-full px-6 py-3.5 focus:outline-none focus:bg-white/30 transition-colors"
              aria-label="Email address" />

            <button
              type="button"
              onClick={() => setEmail('')}
              className="flex-shrink-0 font-inter text-sm font-medium text-accent bg-white rounded-full px-7 py-3.5 hover:bg-white/90 transition-colors whitespace-nowrap">

              Get started
            </button>
          </div>
          <p className="font-inter text-white/40 text-xs mb-14">
            No spam. Unsubscribe anytime. Regulated in Zimbabwe, Zambia & South
            Africa.
          </p>

          {/* Trust badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="flex items-center gap-2 text-white/70">
              <ShieldCheckIcon size={16} />
              <span className="font-inter text-sm">Regulated & Licensed</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2 text-white/70">
              <UsersIcon size={16} />
              <span className="font-inter text-sm">500+ Active Clients</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2 text-white/70">
              <GlobeIcon size={16} />
              <span className="font-inter text-sm">Pan-African Network</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}