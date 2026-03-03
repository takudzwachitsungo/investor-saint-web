import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
function Counter({
  to,
  suffix,
  active




}: {to: number;suffix: string;active: boolean;}) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let n = 0;
    const step = Math.max(1, Math.ceil(to / 60));
    const t = setInterval(() => {
      n = Math.min(n + step, to);
      setVal(n);
      if (n >= to) clearInterval(t);
    }, 20);
    return () => clearInterval(t);
  }, [active, to]);
  return (
    <>
      {val}
      {suffix}
    </>);

}
const stats = [
{
  to: 10,
  suffix: '+',
  label: 'Years of excellence'
},
{
  to: 500,
  suffix: '+',
  label: 'Clients empowered'
},
{
  to: 3,
  suffix: '',
  label: 'Countries'
},
{
  to: 95,
  suffix: '%',
  label: 'Client satisfaction'
}];

const props = [
{
  title: 'Expert Team',
  desc: 'Seasoned professionals with decades of combined experience in finance and technology across African markets.'
},
{
  title: 'Pan-African Presence',
  desc: 'Registered and operating across Zimbabwe, Zambia, and South Africa with deep local market insight.'
},
{
  title: 'Proven Track Record',
  desc: 'A consistent history of delivering measurable results and sustainable growth for our clients.'
},
{
  title: 'Tailored Solutions',
  desc: 'Bespoke strategies designed around your unique business needs, risk profile, and objectives.'
}];

export function ValueProposition() {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-80px'
  });
  return (
    <section
      id="value-proposition"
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
          className="font-inter text-xs text-accent uppercase tracking-widest mb-12">

          Why InvestorSaint
        </motion.p>

        <motion.h2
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
          className="font-inter font-black text-accent leading-[0.95] tracking-tightest mb-20"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 6rem)'
          }}>

          The difference
          <br />
          is measurable.
        </motion.h2>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((s, i) =>
          <motion.div
            key={s.label}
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
              duration: 0.5,
              delay: i * 0.1
            }}
            className="bg-white rounded-3xl p-8 shadow-sm">

              <div
              className="font-inter font-black text-accent leading-none mb-2"
              style={{
                fontSize: 'clamp(2.5rem, 4vw, 4rem)'
              }}>

                <Counter to={s.to} suffix={s.suffix} active={inView} />
              </div>
              <div className="font-inter text-sm text-muted">{s.label}</div>
            </motion.div>
          )}
        </div>

        {/* Two-col: props + quote */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-0">
            {props.map((p, i) =>
            <motion.div
              key={p.title}
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={
              inView ?
              {
                opacity: 1,
                x: 0
              } :
              {}
              }
              transition={{
                duration: 0.5,
                delay: 0.3 + i * 0.1
              }}
              className={`py-7 ${i < props.length - 1 ? 'border-b border-ink/8' : ''}`}>

                <div className="font-inter font-semibold text-ink text-base mb-1">
                  {p.title}
                </div>
                <div className="font-inter text-sm text-muted leading-relaxed">
                  {p.desc}
                </div>
              </motion.div>
            )}
          </div>

          {/* Accent card — brand promise */}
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
              duration: 0.6,
              delay: 0.4
            }}
            className="bg-accent rounded-3xl p-10 flex flex-col justify-between">

            <div className="font-inter text-white/20 text-6xl leading-none font-black select-none mb-6">
              ✦
            </div>
            <div>
              <h3 className="font-inter font-bold text-white text-2xl leading-tight mb-4">
                Your growth is our benchmark.
              </h3>
              <p className="font-inter text-white/80 text-base leading-relaxed mb-8">
                We measure our success by the measurable outcomes we deliver for every client — from portfolio returns to digital transformation milestones.
              </p>
              <a
                href="#cta"
                className="inline-block font-inter text-sm font-semibold text-accent bg-white rounded-full px-6 py-3 hover:bg-white/90 transition-colors">
                Start a conversation
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}