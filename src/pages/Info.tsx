import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowLeft, Wifi, MessageCircle, Mail, ExternalLink, Copy, Check } from "lucide-react";
import { Link } from "react-router-dom";
import lovableLogo from "@/assets/lovable-logo-full.png";
import astronautHero from "@/assets/astronaut-hero.png";
import AmbientParticles from "@/components/AmbientParticles";

const WIFI_SSID = "VIBE-BUILDATHON";
const WIFI_PASSWORD = "vibecheck2026";

const links = [
  {
    label: "Residency Group Chat",
    url: "https://t.me/vibe-residency",
    icon: MessageCircle,
    color: "from-[hsl(199,89%,60%)] to-[hsl(180,70%,50%)]",
  },
  {
    label: "Coding Nights Telegram",
    url: "https://t.me/vibe-coding-nights",
    icon: MessageCircle,
    color: "from-[hsl(330,80%,70%)] to-[hsl(0,85%,70%)]",
  },
  {
    label: "edge@esmeralda.com",
    url: "mailto:edge@esmeralda.com",
    icon: Mail,
    color: "from-[hsl(0,85%,65%)] to-[hsl(15,85%,65%)]",
  },
];

const Info = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <main className="min-h-screen w-screen relative overflow-x-hidden"
      style={{ background: "linear-gradient(160deg, hsl(250 30% 8%) 0%, hsl(230 25% 5%) 40%, hsl(200 30% 8%) 100%)" }}
    >
      {/* Subtle gradient orbs for unique bg */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none" style={{ background: "radial-gradient(circle, hsl(199 89% 60% / 0.3), transparent 70%)" }} />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full opacity-15 pointer-events-none" style={{ background: "radial-gradient(circle, hsl(330 80% 70% / 0.3), transparent 70%)" }} />

      {/* Loading overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: "linear-gradient(160deg, hsl(250 30% 8%) 0%, hsl(230 25% 5%) 40%, hsl(200 30% 8%) 100%)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              {/* Pulsing heart */}
              <motion.div
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                className="text-5xl mb-4"
              >
                💖
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground font-display text-lg"
              >
                Welcome, vibe coder
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient particles */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <AmbientParticles />
      </motion.div>

      {/* Floating astronaut */}
      <motion.div
        className="absolute z-20 pointer-events-none"
        style={{ right: "4%", bottom: "8%" }}
        initial={{ opacity: 0, y: 60 }}
        animate={{
          opacity: 0.7,
          y: [0, -12, 0],
          x: [0, 6, 0],
          rotate: [-2, 2, -2],
        }}
        transition={{
          opacity: { duration: 0.8, delay: 1.5 },
          y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 },
          x: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 },
          rotate: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 },
        }}
      >
        <img src={astronautHero} alt="Floating astronaut" className="w-[100px] sm:w-[140px] h-auto drop-shadow-2xl" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto px-5 py-8 flex flex-col gap-6">
        {/* Back to home */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.3, duration: 0.5 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            <span className="text-gradient-coral">Vibe</span> Hub
          </h1>
          <p className="text-white/50 text-sm">Everything you need in one place</p>
        </motion.div>

        {/* Wi-Fi Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.5 }}
          className="rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Wifi className="w-5 h-5 text-secondary" />
            <span className="font-display font-semibold text-white text-sm uppercase tracking-wider">
              Wi-Fi
            </span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wide mb-0.5">Network</p>
                <p className="text-white font-medium font-display">{WIFI_SSID}</p>
              </div>
              <button
                onClick={() => copyToClipboard(WIFI_SSID, "ssid")}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white/60 hover:text-white"
              >
                {copiedField === "ssid" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wide mb-0.5">Password</p>
                <p className="text-white font-medium font-display">{WIFI_PASSWORD}</p>
              </div>
              <button
                onClick={() => copyToClipboard(WIFI_PASSWORD, "password")}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white/60 hover:text-white"
              >
                {copiedField === "password" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.5 }}
          className="flex flex-col gap-3"
        >
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.url}
              target={link.url.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.75 + i * 0.1, duration: 0.4 }}
              className="group flex items-center gap-4 rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 p-4 hover:bg-white/[0.1] hover:border-white/20 transition-all"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center shrink-0`}>
                <link.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-white/90 font-medium text-sm flex-1">{link.label}</span>
              <ExternalLink className="w-4 h-4 text-white/30 group-hover:text-white/60 transition-colors" />
            </motion.a>
          ))}
        </motion.div>

        {/* Footer badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="flex justify-center pt-4"
        >
          <a
            href="https://lovable.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 border border-white/10 backdrop-blur-md text-xs font-medium tracking-wide text-white/90 hover:text-white transition-colors group"
          >
            A
            <img src={lovableLogo} alt="Lovable" className="h-3 inline-block group-hover:brightness-125 transition-all" />
            Community Event
          </a>
        </motion.div>
      </div>
    </main>
  );
};

export default Info;
