import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
const clientLogos = [
{
  name: 'CABS',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/CABS.jpg'
},
{
  name: 'CBZ Holdings',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/CBZ-Holdings.jpg'
},
{
  name: 'Econet',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/Econet.jpg'
},
{
  name: 'Old Mutual',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/Old-Mutual.jpg'
},
{
  name: 'Steward Bank',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/Steward-Bank.jpg'
},
{
  name: 'Toyota',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/Toyota.jpg'
},
{
  name: 'UNDP',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/UNDP.jpg'
},
{
  name: 'UN Women',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/UN_Women.jpg'
},
{
  name: 'Higherlife Foundation',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/higherlife-foundation.png'
},
{
  name: 'iZoneHub',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/iZoneHub.jpg'
},
{
  name: 'ZIMRA',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/Zimra.jpg'
},
{
  name: 'Lafarge',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/lafargezw.png'
},
{
  name: 'Star FM',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/STAR-FM.jpg'
},
{
  name: 'TEDx Harare',
  url: 'https://investorsaint.com/wp-content/uploads/2022/07/TedxHarare.jpg'
}];

function LogoCard({ client }: {client: (typeof clientLogos)[0];}) {
  return (
    <div className="bg-card rounded-2xl h-16 w-44 flex items-center justify-center mx-2 flex-shrink-0 px-4">
      <img
        src={client.url}
        alt={client.name}
        className="max-h-8 max-w-[120px] object-contain opacity-60 hover:opacity-100 transition-all duration-300"
        onError={(e) => {
          const target = e.currentTarget;
          target.style.display = 'none';
          const parent = target.parentElement;
          if (parent) {
            parent.innerHTML = `<span style="font-family:Inter,sans-serif;font-size:11px;font-weight:500;color:#64748b;text-align:center">${client.name}</span>`;
          }
        }} />

    </div>);

}
export function Clients() {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-60px'
  });
  const doubled = [...clientLogos, ...clientLogos];
  const reversed = [...clientLogos].reverse();
  const doubledReversed = [...reversed, ...reversed];
  return (
    <section id="clients" className="bg-canvas py-28 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-16">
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

          Trusted by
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
          className="font-inter font-black text-accent leading-[0.95] tracking-tightest"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 5rem)'
          }}>

          Leading organizations
          <br />
          across Africa.
        </motion.h2>
      </div>

      {/* Marquee row 1 */}
      <div className="overflow-hidden mb-3">
        <div className="marquee-left">
          {doubled.map((client, i) =>
          <LogoCard key={`r1-${i}`} client={client} />
          )}
        </div>
      </div>

      {/* Marquee row 2 */}
      <div className="overflow-hidden mb-20">
        <div className="marquee-right">
          {doubledReversed.map((client, i) =>
          <LogoCard key={`r2-${i}`} client={client} />
          )}
        </div>
      </div>
    </section>);

}