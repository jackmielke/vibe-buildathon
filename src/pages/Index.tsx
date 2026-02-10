import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import astronautBalloon from "@/assets/astronaut-balloon.png";
import cityscapeBg from "@/assets/cityscape-bg.png";
import lovableLogo from "@/assets/lovable-logo-full.png";
import AmbientParticles from "@/components/AmbientParticles";
import CountdownTimer from "@/components/CountdownTimer";
import FloatingAssets from "@/components/FloatingAssets";
const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);
  return <main className="h-screen w-screen overflow-hidden relative bg-[#0a0a0a]">
      {/* Loading overlay */}
      <AnimatePresence>
        {isLoading && <motion.div className="absolute inset-0 z-50 bg-[#0a0a0a] flex items-center justify-center" exit={{
        opacity: 0,
        scale: 1.1
      }} transition={{
        duration: 0.8,
        ease: "easeInOut"
      }}>
            <motion.div initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} exit={{
          opacity: 0,
          y: -50
        }} transition={{
          duration: 0.5
        }} className="text-center">
              <motion.div animate={{
            rotate: [0, 360]
          }} transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }} className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-primary/30 border-t-primary" />
              <motion.p initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 0.3
          }} className="text-muted-foreground font-display text-lg">
                Entering the vibe...
              </motion.p>
            </motion.div>
          </motion.div>}
      </AnimatePresence>

      {/* Surreal cityscape background */}
      <motion.div className="absolute inset-0" initial={{
      scale: 1.1,
      opacity: 0
    }} animate={{
      scale: 1,
      opacity: 1
    }} transition={{
      duration: 1.2,
      delay: 1.6,
      ease: "easeOut"
    }}>
        <img src={cityscapeBg} alt="Surreal cityscape" className="h-full w-full object-cover" />
      </motion.div>

      {/* Ambient particles */}
      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 2.2,
      duration: 1
    }}>
        <AmbientParticles />
      </motion.div>

      {/* Floating sponsor/partner assets — Easter egg */}
      <AnimatePresence>
        {showEasterEgg && <FloatingAssets />}
      </AnimatePresence>

      {/* Floating astronaut — click to trigger Easter egg */}
      <motion.div
        className="absolute z-30 cursor-pointer"
        style={{ right: "2%", bottom: "5%" }}
        onClick={() => setShowEasterEgg((prev) => !prev)}
        initial={{ opacity: 0, y: 100, x: 50 }}
        animate={{
          opacity: 1,
          y: [0, -15, 0],
          x: [0, 8, 0],
          rotate: [-1, 1.5, -1],
        }}
        transition={{
          opacity: { duration: 0.8, delay: 2 },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2.5 },
          x: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2.5 },
          rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2.5 },
        }}
      >
        <img src={astronautBalloon} alt="Astronaut floating with a heart balloon" className="w-[140px] sm:w-[200px] md:w-[280px] lg:w-[340px] h-auto drop-shadow-2xl" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-12">
        {/* Top badge */}
        <motion.div initial={{
        opacity: 0,
        y: -30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 2.1,
        duration: 0.6
      }} className="flex justify-center md:justify-start">
          <div className="inline-flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-black/40 border border-white/10 backdrop-blur-md">
            <span className="text-xs sm:text-sm font-medium text-white/80 whitespace-nowrap">
              Floor 16 • Frontier Tower • SF
            </span>
          </div>
        </motion.div>

        {/* Center content */}
        <div className="flex-1 flex flex-col items-center md:items-start justify-center text-center md:text-left md:max-w-2xl">
          <motion.h1 initial={{
          opacity: 0,
          y: 40
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 2.2,
          duration: 0.8
        }} className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-4">
            <span className="text-white">The </span>
            <span className="text-gradient-coral">Vibe</span>
            <br />
            <span className="text-white">Buildathon</span>
          </motion.h1>

          <motion.p initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 2.4,
          duration: 0.6
        }} className="text-lg md:text-xl text-white/90 font-medium mb-3 italic">
            Arrive with a dream. Leave with something real.
          </motion.p>

          <motion.p initial={{
          opacity: 0,
          y: 25
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 2.5,
          duration: 0.6
        }} className="text-sm md:text-base text-white/60 max-w-md mb-6">
            Join us for the SF Vibe Buildathon: a Valentine's Day celebration of creativity, community, and building in the heart of San Francisco.
          </motion.p>

          {/* Event details */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 2.6,
          duration: 0.6
        }} className="flex flex-wrap gap-4 justify-center md:justify-start mb-4">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Calendar className="w-4 h-4 text-secondary" />
              <span>Valentine's Day</span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Frontier Tower, SF</span>
            </div>
          </motion.div>

          {/* Countdown Timer */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 2.65,
          duration: 0.6
        }} className="mb-6">
            <CountdownTimer />
          </motion.div>

          {/* CTA Button */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 2.7,
          duration: 0.6
        }}>
            <a href="https://luma.com/vibe-buildathon" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 rounded-xl btn-hero text-base md:text-lg font-display animate-glow-pulse">
              Register
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Bottom Lovable badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="flex justify-center md:justify-start"
        >
          <a
            href="https://lovable.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 border border-white/10 backdrop-blur-md text-xs font-medium tracking-wide text-white/90 hover:text-white transition-colors group uppercase"
          >
            A
            <img src={lovableLogo} alt="Lovable" className="h-3 inline-block group-hover:brightness-125 transition-all" />
            Community Event
          </a>
        </motion.div>
      </div>
    </main>;
};
export default Index;