import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';

const testimonials = [
  {
    quote: "InvestorSaint helped us restructure our entire investment portfolio. Within 18 months, we saw a 34% improvement in returns.",
    author: "Robert Ndlovu",
    role: "Managing Director, Harare Capital Partners",
    companyLogo: "https://investorsaint.com/wp-content/uploads/2022/07/CABS.jpg",
    authorImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&q=80"
  },
  {
    quote: "The digital transformation project was delivered on time and under budget. Our operational efficiency improved by 40%.",
    author: "Amara Osei",
    role: "COO, AfriTech Solutions",
    companyLogo: "https://investorsaint.com/wp-content/uploads/2022/07/Econet.jpg",
    authorImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80"
  },
  {
    quote: "Their wealth management team gave us clarity and confidence in our financial future. Exceptional service from start to finish.",
    author: "Patricia Zimba",
    role: "Entrepreneur, Lusaka",
    companyLogo: "https://investorsaint.com/wp-content/uploads/2022/07/CBZ-Holdings.jpg",
    authorImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&q=80"
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="reviews" className="bg-canvas py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 bg-card rounded-3xl p-10 shadow-sm border border-accent/10">
          
          {/* Left Column: Header */}
          <div className="lg:col-span-4 flex flex-col items-start pt-2">
            <h2 className="font-inter font-black text-accent text-[2.75rem] leading-[1.05] tracking-tight mb-6">
              Real results,
              <br />
              real clients.
            </h2>
            <a href="#clients" className="inline-flex items-center gap-1 font-inter text-sm font-semibold text-accent/80 hover:text-accent transition-colors">
              Partners <ArrowRightIcon size={14} className="ml-1" />
            </a>
          </div>

          {/* Right Column: Carousel */}
          <div className="lg:col-span-8 lg:pl-10 lg:border-l border-accent/10">
            {/* Carousel Header (Logo + Controls) */}
            <div className="flex items-center justify-between mb-10">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={`logo-${currentIndex}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                  src={testimonials[currentIndex].companyLogo}
                  alt="Partner Company"
                  className="h-7 md:h-9 object-contain grayscale opacity-70"
                />
              </AnimatePresence>

              <div className="flex items-center gap-3 text-ink/50">
                <button 
                  onClick={handlePrev}
                  className="p-1 hover:text-accent hover:bg-accent/5 rounded-full transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeftIcon size={18} strokeWidth={2} />
                </button>
                <div className="font-inter text-xs font-bold tracking-widest tabular-nums pt-0.5 opacity-60">
                  {currentIndex + 1} / {testimonials.length}
                </div>
                <button 
                  onClick={handleNext}
                  className="p-1 hover:text-accent hover:bg-accent/5 rounded-full transition-colors"
                  aria-label="Next testimonial"
                >
                  <ArrowRightIcon size={18} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="relative min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <p className="font-inter text-xl md:text-[1.35rem] text-ink leading-relaxed max-w-3xl mb-12 font-medium">
                    “{testimonials[currentIndex].quote}”
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[currentIndex].authorImage}
                      alt={testimonials[currentIndex].author}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-accent/20"
                    />
                    <div>
                      <div className="font-inter font-bold text-ink text-base">
                        {testimonials[currentIndex].author}
                      </div>
                      <div className="font-inter text-muted text-sm mt-0.5">
                        {testimonials[currentIndex].role}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}