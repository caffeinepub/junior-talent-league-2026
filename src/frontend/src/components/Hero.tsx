import { Button } from "@/components/ui/button";
import { Star, Zap } from "lucide-react";
import { motion } from "motion/react";

const STAR_PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 3 + 2,
  delay: Math.random() * 4,
}));

export default function Hero() {
  const handleRegister = () => {
    const el = document.querySelector("#register");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden spotlight-container"
    >
      {/* Dark base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.07_0.01_252)] via-background to-[oklch(0.11_0.01_252)]" />

      {/* Spotlight cones */}
      <div className="spotlight-1" />
      <div className="spotlight-2" />
      <div className="spotlight-3" />

      {/* Stage floor reflection */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background:
            "linear-gradient(to top, oklch(0.14 0.012 250 / 0.6), transparent)",
        }}
      />

      {/* Star particles */}
      {STAR_PARTICLES.map((p) => (
        <div
          key={p.id}
          className="star-particle"
          style={
            {
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              "--duration": `${p.duration}s`,
              "--delay": `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Kids image banner */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/kids-talent-hero.dim_1200x600.jpg"
          alt="Kids performing at Junior Talent League"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-24 pb-16">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <Star className="w-4 h-4 text-primary fill-primary" />
          <span className="section-label">
            Vizag's Premier Kids Talent Event
          </span>
          <Star className="w-4 h-4 text-primary fill-primary" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold uppercase leading-none tracking-tight mb-4"
        >
          <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-9xl gradient-text">
            Junior
          </span>
          <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground">
            Talent
          </span>
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl gradient-text">
            League 2026
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl sm:text-2xl text-muted-foreground mt-6 mb-2 font-medium"
        >
          Vizag's Biggest Kids Talent Event
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-primary/80 italic mb-4 font-body"
        >
          "Where Young Stars Shine"
        </motion.p>

        {/* Organized by */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <span className="text-muted-foreground/70 text-sm">Organized by</span>
          <img
            src="/assets/infinitum_events_logo-019d3f46-6267-7059-920a-2879baa52965.png"
            alt="Infinitum Events"
            className="h-6 w-auto object-contain brightness-200 opacity-90"
          />
          <span className="text-foreground/90 text-sm font-semibold">
            Infinitum Events
          </span>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <Button
            onClick={handleRegister}
            size="lg"
            className="bg-primary text-primary-foreground font-display font-bold text-lg px-10 py-6 rounded-full uppercase tracking-wide hover:bg-primary/90 hover:shadow-gold-md hover:-translate-y-1 transition-all duration-300 animate-pulse-gold"
            data-ocid="hero.primary_button"
          >
            Register Now
          </Button>

          <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm animate-bounce">
            <Zap className="w-4 h-4 fill-amber-400" />
            <span>Limited Slots Available!</span>
            <Zap className="w-4 h-4 fill-amber-400" />
          </div>

          <p className="text-muted-foreground/60 text-sm mt-1">
            📅 2026 · Visakhapatnam, Andhra Pradesh
          </p>
        </motion.div>
      </div>

      {/* Kids activity images at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-20 left-0 right-0 z-10 hidden lg:flex justify-center gap-4 px-8"
      >
        <img
          src="/assets/generated/kids-activities.dim_800x400.jpg"
          alt="Kids activities"
          className="w-64 h-32 object-cover rounded-2xl opacity-60 border border-primary/20 shadow-lg"
        />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-muted-foreground/50 text-xs uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
}
