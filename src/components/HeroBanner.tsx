import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Shield, Truck, Award } from "lucide-react";

const slides = [
  {
    tag: "Welcome to Annapurna Agro Industries",
    title: "Innovating Agriculture for a",
    highlight: "Better Tomorrow!",
    cta: { label: "Shop Now", link: "/shop" },
    bg: "/images/hero-slide-1.jpg",
  },
  {
    tag: "Best Sellers",
    title: "High Performance",
    highlight: "Rotavators",
    cta: { label: "View Rotavators", link: "/shop?category=Rotovators" },
    bg: "/images/hero-slide-2.jpg",
  },
  {
    tag: "New Arrival",
    title: "Premium Quality",
    highlight: "Ploughs & Tools",
    cta: { label: "Shop Ploughs", link: "/shop?category=Ploughs" },
    bg: "/images/hero-slide-3.jpg",
  },
];

const trustBadges = [
  { icon: Shield, text: "Govt. Subsidy Available" },
  { icon: Truck, text: "Door Step Service" },
  { icon: Award, text: "1 Year Warranty" },
  { icon: Shield, text: "ISO Certified" },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
  }, []);

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [resetTimer]);

  const goTo = (index: number) => { setCurrent(index); resetTimer(); };

  const slide = slides[current];

  return (
    <section className="relative">
      {/* Full-width background image hero */}
      <div className="relative w-full overflow-hidden" style={{ minHeight: "500px" }}>
        {/* Background images */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <img
              src={slide.bg}
              alt={slide.highlight}
              className="w-full h-full object-cover"
            />
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-black/50" />
          </motion.div>
        </AnimatePresence>

        {/* Text content */}
        <div className="relative z-10 flex items-center justify-start w-full h-full" style={{ minHeight: "500px" }}>
          <div className="px-6 sm:px-10 md:px-16 lg:px-24 py-16 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <p className="text-primary-foreground/80 text-sm md:text-base mb-3">
                  {slide.tag}
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground leading-tight mb-4">
                  {slide.title}
                  <br />
                  <span className="text-secondary">{slide.highlight}</span>
                </h1>
                <Link
                  to={slide.cta.link}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-secondary text-secondary-foreground font-bold rounded-sm hover:brightness-110 transition-all text-sm md:text-base shadow-lg"
                >
                  {slide.cta.label}
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-secondary" : "w-2.5 bg-primary-foreground/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Trust badges */}
      <div className="bg-card border-t border-border">
        <div className="container py-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {trustBadges.map((item, i) => (
              <div key={i} className="flex items-center gap-2 justify-center py-1">
                <item.icon className="h-4 w-4 text-accent shrink-0" />
                <span className="text-xs md:text-sm font-medium text-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
