import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ShieldCheckIcon, Globe2Icon, CpuIcon } from 'lucide-react';
import { useRef } from 'react';

const pillars = [
  {
    icon: CpuIcon,
    number: '01',
    title: 'Tech-Driven Insights',
    subtitle: 'Data. Analytics. Edge.',
    description: 'We leverage advanced data analytics and digital tools to identify market trends before they become mainstream, giving our clients a definitive strategic edge.',
    gradient: 'from-blue-500 to-cyan-400',
    glowColor: 'rgba(59, 130, 246, 0.08)',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    icon: Globe2Icon,
    number: '02',
    title: 'Localized Market Mastery',
    subtitle: 'Africa. Expertise. Nuance.',
    description: "Deep understanding of African economic landscapes. We don't just deploy capital; we navigate the specific nuances of Zimbabwe, Zambia, and South Africa.",
    gradient: 'from-accent to-blue-400',
    glowColor: 'rgba(24, 119, 186, 0.08)',
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
  },
  {
    icon: ShieldCheckIcon,
    number: '03',
    title: 'Uncompromising Mitigation',
    subtitle: 'Protection. Resilience. Shield.',
    description: 'Growth is meaningless without protection. Our proprietary risk assessment frameworks ensure your wealth and enterprise are shielded from volatility.',
    gradient: 'from-violet-500 to-purple-400',
    glowColor: 'rgba(139, 92, 246, 0.08)',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-500',
  },
];

function PillarCard({ pillar, index }: { pillar: typeof pillars[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-5, 5]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const Icon = pillar.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative"
    >
      {/* Glow effect behind card */}
      <div
        className="absolute -inset-1 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"
        style={{ background: pillar.glowColor }}
      />

      <div className="relative h-full rounded-[2rem] bg-white border border-ink/[0.06] shadow-sm p-10 overflow-hidden transition-all duration-500 group-hover:shadow-xl group-hover:border-ink/[0.1]">
        
        {/* Giant background number */}
        <div
          className={`absolute -top-6 -right-4 font-inter font-black text-[12rem] leading-none bg-gradient-to-br ${pillar.gradient} bg-clip-text text-transparent opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-700 select-none pointer-events-none`}
          style={{ transform: 'translateZ(-20px)' }}
        >
          {pillar.number}
        </div>

        {/* Header row */}
        <div className="flex items-start justify-between mb-8 relative z-10">
          <div className={`w-14 h-14 rounded-2xl ${pillar.iconBg} flex items-center justify-center`}>
            <Icon size={26} className={pillar.iconColor} strokeWidth={1.8} />
          </div>
          <span className={`font-inter font-black text-5xl bg-gradient-to-br ${pillar.gradient} bg-clip-text text-transparent opacity-20 group-hover:opacity-40 transition-opacity duration-500`}>
            {pillar.number}
          </span>
        </div>

        {/* Subtitle */}
        <p className={`font-inter text-xs font-bold uppercase tracking-[0.25em] bg-gradient-to-r ${pillar.gradient} bg-clip-text text-transparent mb-4`}>
          {pillar.subtitle}
        </p>

        {/* Title */}
        <h3 className="font-inter font-bold text-ink text-2xl leading-tight mb-5">
          {pillar.title}
        </h3>

        {/* Divider line with gradient */}
        <div className={`w-16 h-[2px] bg-gradient-to-r ${pillar.gradient} mb-5 rounded-full group-hover:w-24 transition-all duration-500`} />

        {/* Description */}
        <p className="font-inter text-muted leading-relaxed group-hover:text-ink/70 transition-colors duration-500">
          {pillar.description}
        </p>

        {/* Corner accent */}
        <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${pillar.gradient} opacity-[0.03] rounded-tl-[4rem] group-hover:opacity-[0.06] transition-opacity duration-700`} />
      </div>
    </motion.div>
  );
}

export function Philosophy() {
  return (
    <section id="philosophy" className="bg-canvas py-32 px-6 lg:px-10 relative overflow-hidden">
      {/* Ambient background effects */}
      <div className="absolute top-[-30%] right-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-5%] w-[500px] h-[500px] bg-violet-400/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/5 border border-accent/10 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-inter text-xs font-bold tracking-[0.2em] uppercase text-accent">Our Methodology</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-inter font-black text-ink leading-[1.05] tracking-tight mb-8"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
          >
            The InvestorSaint{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-blue-400 to-violet-400">
              Philosophy.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-inter text-muted text-lg md:text-xl leading-relaxed"
          >
            We believe that modern wealth management is not just about asset allocation—it's about the intersection of{' '}
            <span className="text-ink font-medium">pristine digital strategy</span> and{' '}
            <span className="text-ink font-medium">unyielding market intelligence.</span>
          </motion.p>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="flex justify-center items-center gap-8 md:gap-16 mb-20"
        >
          {[
            { value: '3', label: 'Core Pillars' },
            { value: '10+', label: 'Years Refined' },
            { value: '100%', label: 'Commitment' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <span className="font-inter font-black text-3xl md:text-4xl text-ink">{stat.value}</span>
              <span className="font-inter text-[11px] text-muted uppercase tracking-[0.2em] font-bold mt-1.5">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8" style={{ perspective: '1200px' }}>
          {pillars.map((pillar, index) => (
            <PillarCard key={index} pillar={pillar} index={index} />
          ))}
        </div>

        {/* Bottom accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          className="mt-20 h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent"
        />
      </div>
    </section>
  );
}
