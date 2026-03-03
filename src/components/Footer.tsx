import React, { useState } from 'react';
import {
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon } from
'lucide-react';
export function Footer() {
  const [email, setEmail] = useState('');
  return (
    <footer className="bg-ink px-6 lg:px-10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto">
        {/* Faded wordmark */}
        <div
          className="font-inter font-black text-canvas/8 mb-12 leading-none select-none"
          style={{
            fontSize: 'clamp(3rem, 8vw, 7rem)'
          }}>

          InvestorSaint
        </div>

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-canvas/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#home" className="block mb-4">
              <img 
                src="/logo.svg" 
                alt="InvestorSaint" 
                className="h-8 w-auto object-contain bg-white rounded-sm p-1"
              />
            </a>
            <p className="font-inter text-sm text-canvas/50 leading-relaxed mb-6">
              Premier financial and digital advisory. Empowering Africa's
              enterprises.
            </p>
            <div className="flex gap-3">
              {[
              {
                Icon: LinkedinIcon,
                label: 'LinkedIn'
              },
              {
                Icon: TwitterIcon,
                label: 'Twitter'
              },
              {
                Icon: InstagramIcon,
                label: 'Instagram'
              }].
              map(({ Icon, label }) =>
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-8 h-8 rounded-full bg-canvas/10 flex items-center justify-center text-canvas/40 hover:text-canvas hover:bg-accent transition-all duration-200">

                  <Icon size={13} />
                </a>
              )}
            </div>
          </div>

          {/* Company */}
          <div>
            <div className="font-inter text-xs text-canvas/50 uppercase tracking-widest mb-5">
              Company
            </div>
            <ul className="space-y-3">
              {[
              'About Us',
              'Our Team',
              'Careers',
              'News & Insights',
              'Contact'].
              map((item) =>
              <li key={item}>
                  <a
                  href="#"
                  className="font-inter text-sm text-canvas/50 hover:text-canvas transition-colors">

                    {item}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="font-inter text-xs text-canvas/50 uppercase tracking-widest mb-5">
              Services
            </div>
            <ul className="space-y-3">
              {[
              'Investment Advisory',
              'Digital Solutions',
              'Business Consulting',
              'Wealth Management',
              'Enterprise Development'].
              map((item) =>
              <li key={item}>
                  <a
                  href="#products"
                  className="font-inter text-sm text-canvas/50 hover:text-canvas transition-colors">

                    {item}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="font-inter text-xs text-canvas/50 uppercase tracking-widest mb-5">
              Stay Informed
            </div>
            <p className="font-inter text-sm text-canvas/50 mb-4 leading-relaxed">
              Get insights on African markets and financial strategy.
            </p>
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 min-w-0 font-inter text-sm text-canvas bg-canvas/10 rounded-l-full px-4 py-2.5 focus:outline-none placeholder-canvas/30"
                aria-label="Newsletter email" />

              <button
                type="button"
                onClick={() => setEmail('')}
                className="bg-accent hover:bg-[#1565a0] text-white rounded-r-full px-6 py-2.5 transition-colors text-sm font-medium"
                aria-label="Subscribe">

                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs text-canvas/30">
            © 2024 InvestorSaint. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3 font-inter text-xs text-canvas/30">
            <span>🇿🇼 Zimbabwe</span>
            <span className="text-canvas/20">·</span>
            <span>🇿🇲 Zambia</span>
            <span className="text-canvas/20">·</span>
            <span>🇿🇦 South Africa</span>
          </div>
          <div className="flex gap-5">
            <a
              href="#"
              className="font-inter text-xs text-canvas/30 hover:text-canvas transition-colors">

              Privacy Policy
            </a>
            <a
              href="#"
              className="font-inter text-xs text-canvas/30 hover:text-canvas transition-colors">

              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>);

}