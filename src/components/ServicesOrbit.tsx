import { useRef } from 'react';
import { motion } from 'framer-motion';

/*
  Layout mirrors the ramotion.com inspiration:
  - Two concentric dashed circles, perfectly centered.
  - A horizontal axis line through the middle with "Individual" left, "Enterprise" right.
  - "Mastery Area" label sitting just above the inner circle.
  - 6 dark pills (core services) clustered INSIDE the inner circle, arranged in 3 rows of 2.
  - 6 light/faded pills (extensions) sitting BETWEEN the inner and outer circles.
  All coordinates are percentages of the container so they stay centered.
*/

interface OrbitNode {
  id: string;
  label: string;
  icon?: string;
  iconColor?: string;
  // position as percentage of container width/height
  xPercent: number;
  yPercent: number;
  theme: 'dark' | 'light';
}

const orbitNodes: OrbitNode[] = [
  // === INNER CIRCLE: Core services (dark pills, 3 rows x 2 cols) ===
  // Row 1 (y=28)
  { id: 'core-1', label: 'Financial Strategy', icon: '🟡', xPercent: 38, yPercent: 28, theme: 'dark' },
  { id: 'core-2', label: 'Corporate Finance',  icon: '🟪', xPercent: 62, yPercent: 28, theme: 'dark' },
  // Row 2 (y=46 — aligns with horizontal axis)
  { id: 'core-3', label: 'Wealth Management',  icon: '🔵', xPercent: 38, yPercent: 46, theme: 'dark' },
  { id: 'core-4', label: 'Digital Advisory',    icon: '🟦', xPercent: 62, yPercent: 46, theme: 'dark' },
  // Row 3 (y=64)
  { id: 'core-5', label: 'Retirement Planning', icon: '❤️', xPercent: 38, yPercent: 64, theme: 'dark' },
  { id: 'core-6', label: 'Tech Implementation', icon: '🟩', xPercent: 62, yPercent: 64, theme: 'dark' },

  // === OUTER RING: Extension services (light/faded pills) ===
  // Left side (Individual) — mirrors right at same Y values
  { id: 'ext-L1', label: 'Estate Planning',           xPercent: 20, yPercent: 28, theme: 'light' },
  { id: 'ext-L2', label: 'Tax Structuring',            xPercent: 18, yPercent: 46, theme: 'light' },
  { id: 'ext-L3', label: 'Portfolio Diversification',   xPercent: 20, yPercent: 64, theme: 'light' },
  // Right side (Enterprise) — exact mirror of left
  { id: 'ext-R1', label: 'Business Valuation',  xPercent: 80, yPercent: 28, theme: 'light' },
  { id: 'ext-R2', label: 'Risk Assessment',     xPercent: 82, yPercent: 46, theme: 'light' },
  { id: 'ext-R3', label: 'Market Analysis',     xPercent: 80, yPercent: 64, theme: 'light' },
];

function NodePill({ node }: { node: OrbitNode }) {
  const isDark = node.theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, type: 'spring', bounce: 0.35 }}
      className={`
        absolute flex items-center gap-2 px-5 py-2.5 rounded-full font-inter text-[13px] font-semibold
        whitespace-nowrap border transition-all duration-300 cursor-default
        hover:scale-105 hover:shadow-lg hover:z-50
        ${isDark
          ? 'bg-[#1C1C1E] text-white border-transparent shadow-md z-10'
          : 'bg-white/60 text-ink/35 border-ink/10 shadow-sm hover:text-ink/70 hover:bg-white z-0'
        }
      `}
      style={{
        left: `${node.xPercent}%`,
        top: `${node.yPercent}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{
          duration: 3.5 + Math.random() * 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="flex items-center gap-2"
      >
        {node.icon && <span className="text-[11px]">{node.icon}</span>}
        {node.label}
      </motion.div>
    </motion.div>
  );
}

export function ServicesOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="services-orbit"
      className="bg-[#FAFAFA] py-28 overflow-hidden relative border-y border-ink/5"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-inter text-xs text-accent uppercase tracking-widest mb-4 font-bold"
        >
          Capabilities Map
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-inter font-black text-ink text-[2.5rem] md:text-[3.5rem] leading-[1.05] tracking-tightest mb-4"
        >
          Comprehensive Solutions<br />
          <span className="text-accent">Across the Spectrum</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-inter text-muted text-base max-w-2xl mx-auto"
        >
          With over 10 years of experience in the industry, our offerings have evolved into a
          set of services that complement each other across all touchpoints.
        </motion.p>
      </div>

      {/* Orbit Container */}
      <div
        ref={containerRef}
        className="relative w-full max-w-[1100px] mx-auto"
        style={{ height: '520px' }}
      >
        {/* ── Horizontal axis line ── */}
        <div className="absolute top-[46%] left-[8%] right-[8%] h-px bg-ink/10" />

        {/* ── Axis Labels ── */}
        <div className="absolute top-[46%] left-[8%] -translate-y-1/2 -translate-x-full pr-3 font-inter font-bold text-ink text-sm hidden lg:flex items-center gap-1.5">
          Individual <span className="text-ink/50 text-[8px]">●</span>
        </div>
        <div className="absolute top-[46%] right-[8%] -translate-y-1/2 translate-x-full pl-3 font-inter font-bold text-ink text-sm hidden lg:flex items-center gap-1.5">
          <span className="text-ink/50 text-[8px]">●</span> Enterprise
        </div>

        {/* ── "Mastery Area" label ── */}
        <div className="absolute top-[16%] left-1/2 -translate-x-1/2 text-center font-inter font-bold text-ink text-sm z-0">
          <span className="block">Mastery</span>
          <span className="block text-ink/60">Area</span>
        </div>

        {/* ── Inner Circle (smaller, dashed) ── */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute rounded-full border border-dashed border-ink/15 pointer-events-none"
          style={{
            width: '340px',
            height: '340px',
            top: 'calc(50% - 170px)',
            left: 'calc(50% - 170px)',
          }}
        />

        {/* ── Outer Circle (larger, dashed) ── */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
          className="absolute rounded-full border border-dashed border-ink/10 pointer-events-none"
          style={{
            width: '680px',
            height: '680px',
            top: 'calc(50% - 340px)',
            left: 'calc(50% - 340px)',
          }}
        />

        {/* ── Nodes ── */}
        {orbitNodes.map((node) => (
          <NodePill key={node.id} node={node} />
        ))}
      </div>
    </section>
  );
}
