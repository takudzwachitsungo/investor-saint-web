import React, { useRef, createElement } from 'react';
import { motion, useInView } from 'framer-motion';
import { LinkedinIcon, TwitterIcon } from 'lucide-react';
// Team photos sourced from InvestorSaint website
const members = [
{
  name: 'Kudzai M. Mubaiwa',
  title: 'Managing Consultant',
  bio: 'Visionary leader driving InvestorSaint\'s Pan-African mission with deep expertise in financial markets and enterprise development.',
  tags: ['Strategy', 'Finance', 'Leadership'],
  photo: 'https://investorsaint.com/wp-content/uploads/2024/04/Kudzai-M.-Mubaiwa-1-480x300.jpg',
  initials: 'KM',
  gradient: 'linear-gradient(135deg, #1a7abf, #1565a0)'
},
{
  name: 'Shalom Gowero',
  title: 'Financial Consultant',
  bio: 'Expert financial consultant specializing in portfolio management and risk assessment strategy across African markets.',
  tags: ['Consulting', 'Risk', 'Finance'],
  photo: 'https://investorsaint.com/wp-content/uploads/2024/04/Shalom-Gowero-1-480x300.jpg',
  initials: 'SG',
  gradient: 'linear-gradient(135deg, #0ea5e9, #0284c7)'
},
{
  name: 'Theo Chinembiri',
  title: 'Business Advisor',
  bio: 'Strategic business advisor driving growth and digital transformation for emerging enterprises and institutions.',
  tags: ['Advisory', 'Growth', 'Digital'],
  photo: 'https://investorsaint.com/wp-content/uploads/2024/10/TChinembiri-lrg-480x300.jpg',
  initials: 'TC',
  gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)'
},
{
  name: 'Makanaka Msipa',
  title: 'Client Relations Associate',
  bio: 'Dedicated client relationship specialist ensuring exceptional outcomes and seamless communication across our network.',
  tags: ['Client Success', 'Relations', 'Support'],
  photo: 'https://investorsaint.com/wp-content/uploads/2024/04/Makanaka-Msipa-1-480x300.jpg',
  initials: 'MM',
  gradient: 'linear-gradient(135deg, #1a7abf, #0ea5e9)'
}];

export function Team() {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-60px'
  });
  return (
    <section id="team" className="bg-section-alt py-28 px-6 lg:px-10" ref={ref}>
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
          className="font-inter text-xs text-accent uppercase tracking-widest mb-4">

          The Team
        </motion.p>
        <motion.h2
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
          className="font-inter font-black text-accent leading-[0.95] tracking-tightest mb-16"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 5rem)'
          }}>

          The people
          <br />
          behind the work.
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {members.map((m, i) =>
          <motion.div
            key={m.name}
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
              duration: 0.5,
              delay: i * 0.1
            }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm">

              {/* Photo header */}
              <div className="h-48 overflow-hidden relative">
                <img
                src={m.photo}
                alt={m.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  // Fallback to gradient with initials if photo fails
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.style.background = m.gradient;
                    parent.style.display = 'flex';
                    parent.style.alignItems = 'center';
                    parent.style.justifyContent = 'center';
                    const span = document.createElement('span');
                    span.className =
                    'font-inter font-black text-white/30 text-5xl';
                    span.textContent = m.initials;
                    parent.appendChild(span);
                  }
                }} />

              </div>
              <div className="p-6">
                <div className="font-inter font-semibold text-ink text-base mb-0.5">
                  {m.name}
                </div>
                <div className="font-inter text-accent text-xs font-semibold mb-3">
                  {m.title}
                </div>
                <p className="font-inter text-muted text-xs leading-relaxed mb-4">
                  {m.bio}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {m.tags.map((tag) =>
                <span
                  key={tag}
                  className="font-inter text-xs text-accent/70 bg-card rounded-full px-2.5 py-0.5">

                      {tag}
                    </span>
                )}
                </div>
                <div className="flex gap-3">
                  <a
                  href="https://investorsaint.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} LinkedIn`}
                  className="text-ink/30 hover:text-accent transition-colors">

                    <LinkedinIcon size={14} />
                  </a>
                  <a
                  href="https://investorsaint.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} Twitter`}
                  className="text-ink/30 hover:text-accent transition-colors">

                    <TwitterIcon size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}