import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
export function AboutUs() {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-80px'
  });
  return (
    <section
      id="about"
      className="bg-section-alt py-28 px-6 lg:px-10"
      ref={ref}>

      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{
            opacity: 0
          }}
          animate={
          inView ?
          {
            opacity: 1
          } :
          {}
          }
          transition={{
            duration: 0.4
          }}
          className="font-inter text-xs text-accent uppercase tracking-widest mb-12">

          About InvestorSaint
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{
              opacity: 0,
              y: 32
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
            }}>

            <h2
              className="font-inter font-black text-accent leading-[0.95] tracking-tightest mb-8"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 5rem)'
              }}>

              Premier advisory
              <br />
              for Africa's
              <br />
              enterprises.
            </h2>
            <p className="font-inter text-base text-muted leading-relaxed mb-5 max-w-lg">
              InvestorSaint is a premier financial and digital advisory firm
              with a Pan-African footprint spanning Zimbabwe, Zambia and South
              Africa. Founded on the principle that every enterprise deserves
              world-class financial guidance.
            </p>
            <p className="font-inter text-base text-muted leading-relaxed max-w-lg">
              Our multidisciplinary team combines deep financial expertise with
              cutting-edge digital capabilities to deliver transformative
              outcomes for businesses and individuals across the continent.
            </p>
            <a
              href="#products"
              className="inline-flex items-center gap-2 mt-8 font-inter text-sm font-medium text-white bg-accent rounded-full px-7 py-3 hover:bg-[#1565a0] transition-colors">

              Our Services
            </a>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{
              opacity: 0,
              y: 32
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
              duration: 0.6,
              delay: 0.15
            }}
            className="flex flex-col gap-6">

            <div className="rounded-3xl overflow-hidden bg-card">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=700&q=80"
                alt="InvestorSaint team"
                className="w-full h-72 object-cover" />

            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="font-inter font-black text-accent text-3xl leading-none mb-1">
                  10+
                </div>
                <div className="font-inter text-xs text-muted">Years</div>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="font-inter font-black text-accent text-3xl leading-none mb-1">
                  500+
                </div>
                <div className="font-inter text-xs text-muted">Clients</div>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="font-inter font-black text-accent text-3xl leading-none mb-1">
                  95%
                </div>
                <div className="font-inter text-xs text-muted">
                  Satisfaction
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="font-inter text-xs text-accent uppercase tracking-widest mb-4">
                Regulated & Licensed
              </div>
              <div className="flex flex-wrap gap-2">
                {['🇿🇼 Zimbabwe', '🇿🇲 Zambia', '🇿🇦 South Africa'].map((c) =>
                <span
                  key={c}
                  className="font-inter text-sm text-ink border border-accent/20 bg-canvas rounded-full px-4 py-1.5">

                    {c}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}