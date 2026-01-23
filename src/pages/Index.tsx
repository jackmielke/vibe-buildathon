import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import astronautHero from "@/assets/astronaut-hero.png";

const Index = () => {
  return (
    <main className="h-screen w-screen overflow-hidden relative bg-background">
      {/* Background astronaut image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={astronautHero}
          alt="Astronaut floating with a heart balloon"
          className="h-full w-full object-contain opacity-40 md:opacity-50 scale-110 md:scale-100"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-12">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex justify-center md:justify-start"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/30 border border-border/30 backdrop-blur-md">
            <span className="text-sm font-medium text-muted-foreground">
              Floor 16 • Frontier Tower • SF
            </span>
          </div>
        </motion.div>

        {/* Center content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none mb-4"
          >
            <span className="text-foreground">The </span>
            <span className="text-gradient-coral">Vibe</span>
            <br />
            <span className="text-foreground">Buildathon</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-base md:text-lg text-muted-foreground max-w-md mb-6"
          >
            A weekend of building, vibing, and shipping together.
          </motion.p>

          {/* Event details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-4 justify-center mb-8"
          >
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Calendar className="w-4 h-4 text-secondary" />
              <span>Coming Soon</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Frontier Tower, SF</span>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <a
              href="https://lu.ma/lovable-hackathon-placeholder"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 rounded-xl btn-hero text-base md:text-lg font-display animate-glow-pulse"
            >
              Register on Luma
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Bottom branding */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs text-muted-foreground/60">
            Hosted with 💙 by Lovable
          </p>
        </motion.div>
      </div>
    </main>
  );
};

export default Index;
