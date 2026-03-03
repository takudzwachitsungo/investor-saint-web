import React from 'react';
import { motion } from 'framer-motion';
export function Hero() {
  return (
    <section id="home" className="bg-canvas pt-28 pb-16 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto pt-8">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-inter text-sm font-medium text-accent mb-6">
            Financial & Digital Advisory — Zimbabwe · Zambia · South Africa
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-inter font-black leading-[1.1] tracking-tightest mb-8 text-ink"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
            <span className="text-ink">Financial</span>{' '}
            <span className="text-accent">advisory</span> &
            <br />
            <span className="text-ink">enterprise</span>{' '}
            <span className="text-accent">development.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-inter text-lg text-muted max-w-2xl leading-relaxed mb-10">
            We help businesses and individuals across Africa grow and protect
            their wealth through strategic financial guidance and digital
            transformation.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex items-center gap-3">
            <a
              href="#products"
              className="font-inter text-sm font-medium text-white bg-accent rounded-full px-7 py-3 hover:bg-[#1565a0] transition-colors">
              Our Services
            </a>
            <a
              href="#about"
              className="font-inter text-sm text-accent border border-accent/25 rounded-full px-7 py-3 hover:border-accent transition-colors">
              Learn more
            </a>
          </motion.div>
        </div>

        {/* Hero showcase card */}
        <motion.div
          initial={{
            opacity: 0,
            y: 32
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.7,
            delay: 0.5
          }}
          className="mt-16 rounded-3xl bg-card overflow-hidden"
          style={{
            minHeight: '480px'
          }}>

          <div className="relative w-full h-full min-h-[480px]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover min-h-[480px]"
              style={{
                minHeight: '480px'
              }}>

              <source
                src="https://www.pexels.com/download/video/6590469/"
                type="video/mp4" />

              {/* Fallback image if video fails to load */}
              <img
                src="https://www.pexels.com/download/video/6590469/"
                alt="African financial advisory showcase"
                className="w-full h-full object-cover" />

            </video>
            {/* Overlay stats */}
            <div className="absolute bottom-8 left-8 right-8 flex flex-wrap gap-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4">
                <div className="font-inter font-black text-accent text-3xl leading-none">
                  10+
                </div>
                <div className="font-inter text-xs text-muted mt-1">
                  Years of Excellence
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4">
                <div className="font-inter font-black text-accent text-3xl leading-none">
                  500+
                </div>
                <div className="font-inter text-xs text-muted mt-1">
                  Clients Served
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4">
                <div className="font-inter font-black text-accent text-3xl leading-none">
                  3
                </div>
                <div className="font-inter text-xs text-muted mt-1">
                  Countries
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4">
                <div className="font-inter font-black text-accent text-3xl leading-none">
                  95%
                </div>
                <div className="font-inter text-xs text-muted mt-1">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}