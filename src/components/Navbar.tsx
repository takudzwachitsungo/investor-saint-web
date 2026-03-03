import React, { useEffect, useState } from 'react';
import { MenuIcon, XIcon, ChevronDownIcon } from 'lucide-react';
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-canvas ${scrolled ? 'shadow-sm' : ''}`}>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Wordmark */}
          <a
            href="#home"
            className="flex items-center">
            <img 
              src="/logo.svg" 
              alt="InvestorSaint" 
              className="h-10 w-auto object-contain"
            />
          </a>

          {/* Center Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="font-inter text-sm text-ink/60 hover:text-accent transition-colors">

              About
            </a>
            <div className="relative">
              <button
                className="flex items-center gap-1 font-inter text-sm text-ink/60 hover:text-accent transition-colors"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onClick={() => setServicesOpen(!servicesOpen)}>

                Services
                <ChevronDownIcon
                  size={12}
                  className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />

              </button>
              {servicesOpen &&
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 bg-canvas border border-accent/10 rounded-2xl p-3 shadow-lg"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}>

                  {[
                    { label: 'Who We Serve', href: '#who-we-serve' },
                    { label: 'Investment Advisory', href: '#products' },
                    { label: 'Digital Solutions', href: '#services-orbit' },
                    { label: 'Wealth Management', href: '#products' },
                  ].map((s) =>
                <a
                  key={s.label}
                  href={s.href}
                  className="block px-3 py-2 font-inter text-sm text-ink/70 hover:text-accent hover:bg-card rounded-lg transition-colors">

                      {s.label}
                    </a>
                )}
                </div>
              }
            </div>
            <a
              href="#philosophy"
              className="font-inter text-sm text-ink/60 hover:text-accent transition-colors">

              Philosophy
            </a>
            <a
              href="#clients"
              className="font-inter text-sm text-ink/60 hover:text-accent transition-colors">

              Clients
            </a>
            <a
              href="#team"
              className="font-inter text-sm text-ink/60 hover:text-accent transition-colors">

              Team
            </a>
          </div>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#cta"
              className="font-inter text-sm font-medium text-white bg-accent rounded-full px-5 py-2 hover:bg-[#1565a0] transition-colors">

              Contact
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-ink p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu">

            {mobileOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen &&
      <div className="md:hidden bg-canvas border-t border-accent/10 px-6 py-5 flex flex-col gap-4">
          {[
            { label: 'About', href: '#about' },
            { label: 'Services', href: '#products' },
            { label: 'Philosophy', href: '#philosophy' },
            { label: 'Clients', href: '#clients' },
            { label: 'Team', href: '#team' },
          ].map((l) =>
        <a
          key={l.label}
          href={l.href}
          onClick={() => setMobileOpen(false)}
          className="font-inter text-sm text-ink/70 hover:text-accent transition-colors">

              {l.label}
            </a>
        )}
          <div className="flex gap-3 pt-2">
            <a
            href="#cta"
            className="font-inter text-sm font-medium text-white bg-accent rounded-full px-5 py-2">

              Contact
            </a>
          </div>
        </div>
      }
    </nav>);

}