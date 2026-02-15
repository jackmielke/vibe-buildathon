import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import { ArrowLeft, Wifi, MessageCircle, Mail, ExternalLink, Copy, Check } from "lucide-react";
import { Link } from "react-router-dom";
import lovableLogo from "@/assets/lovable-logo-full.png";
import astronautBalloon from "@/assets/astronaut-balloon.png";
import cityscapeBg from "@/assets/cityscape-bg.png";
import vibeHubQr from "@/assets/vibe-hub-qr.jpg";
import AmbientParticles from "@/components/AmbientParticles";
import FlappyAstronaut from "@/components/FlappyAstronaut";
import ProjectShowcase from "@/components/ProjectShowcase";

const WIFI_SSID = "FrontierTower";
const WIFI_PASSWORD = "frontiertower995";

const links = [
  {
    label: "Vibe Residency Group Chat",
    url: "https://t.me/+yjwxvderAC5hN2Ux",
    icon: MessageCircle,
    color: "from-[hsl(199,89%,60%)] to-[hsl(180,70%,50%)]",
  },
  {
    label: "Vibe Coding Nights Telegram",
    url: "https://t.me/+EBFzKXmJAVk5ZGU0",
    icon: MessageCircle,
    color: "from-[hsl(330,80%,70%)] to-[hsl(0,85%,70%)]",
  },
  {
    label: "Edge Esmeralda",
    url: "https://www.edgeesmeralda.com",
    icon: ExternalLink,
    color: "from-[hsl(0,85%,65%)] to-[hsl(15,85%,65%)]",
  },
];

const Info = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isFlying, setIsFlying] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const orbTopX = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <main ref={containerRef} className="min-h-screen w-screen relative overflow-x-hidden"
      style={{ background: "linear-gradient(160deg, hsl(250 30% 8%) 0%, hsl(230 25% 5%) 40%, hsl(200 30% 8%) 100%)" }}
    >
      {/* Cityscape background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 pointer-events-none"
        style={{ backgroundImage: `url(${cityscapeBg})` }}
      />

      {/* Parallax gradient orbs */}
      <motion.div
        className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(199 89% 60% / 0.3), transparent 70%)", y: orbTopY, x: orbTopX }}
      />
      <motion.div
        className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(330 80% 70% / 0.3), transparent 70%)", y: orbBottomY }}
      />
      {/* Ambient particles */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <AmbientParticles />
      </motion.div>

      {/* Floating astronaut — click to fly around */}
      <motion.div
        className="absolute z-20 cursor-pointer"
        style={{ right: "4%", bottom: "8%" }}
        initial={{ opacity: 0, y: 60 }}
        animate={
          isFlying
            ? {
                opacity: 0.9,
                x: [0, -150, -250, -100, 100, 200, 50, 0],
                y: [0, -200, -400, -300, -350, -150, -50, 0],
                rotate: [0, -30, -60, -90, -120, -60, -20, 0],
                scale: [1, 1.1, 0.9, 1.05, 0.95, 1.1, 1, 1],
              }
            : {
                opacity: 0.7,
                y: [0, -12, 0],
                x: [0, 6, 0],
                rotate: [-2, 2, -2],
              }
        }
        transition={
          isFlying
            ? {
                duration: 4,
                ease: "easeInOut",
                times: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
              }
            : {
                opacity: { duration: 0.8, delay: 1.5 },
                y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 },
                x: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 },
                rotate: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 },
              }
        }
        onClick={() => {
          if (!isFlying) {
            setIsFlying(true);
            setTimeout(() => setIsFlying(false), 4000);
          }
        }}
        onAnimationComplete={() => isFlying && setIsFlying(false)}
      >
        <img src={astronautBalloon} alt="Floating astronaut" className="w-[80px] sm:w-[110px] h-auto drop-shadow-2xl" />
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

        {/* Lovable Promo Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          className="rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <img src={lovableLogo} alt="Lovable" className="h-4" />
            <span className="font-display font-semibold text-white text-sm uppercase tracking-wider">
              Free Pro Access
            </span>
          </div>
          <p className="text-white/60 text-sm mb-4 leading-relaxed">
            Get free Lovable Pro Plan 1 (100 credits, $25 value) during the event.
          </p>
          <div className="flex items-center justify-between bg-white/[0.04] rounded-xl p-3 border border-white/5 mb-4">
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wide mb-0.5">Discount Code</p>
              <p className="text-white font-bold font-display text-lg tracking-wide">VIBELOVEHACK</p>
            </div>
            <button
              onClick={() => copyToClipboard("VIBELOVEHACK", "promo")}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white/60 hover:text-white"
            >
              {copiedField === "promo" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <ol className="text-white/50 text-xs space-y-1.5 list-decimal list-inside">
            <li>Go to <a href="https://lovable.dev" target="_blank" rel="noopener noreferrer" className="text-teal underline">lovable.dev</a></li>
            <li>Create an account or go to Settings → Plans & Credits</li>
            <li>Select Pro Plan 1 (monthly) & enter code at checkout</li>
          </ol>
          <p className="text-white/30 text-[10px] mt-3">Redeem by end of event. Don't share outside the event.</p>
        </motion.div>

        {/* Flappy Astronaut Game */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.05, duration: 0.6 }}
          className="rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">🚀</span>
            <span className="font-display font-semibold text-white text-sm uppercase tracking-wider">
              Flappy Astronaut
            </span>
          </div>
          <FlappyAstronaut />
        </motion.div>

        {/* Project Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.6 }}
          className="rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">🏗️</span>
            <span className="font-display font-semibold text-white text-sm uppercase tracking-wider">
              Project Showcase
            </span>
          </div>
          <ProjectShowcase />
        </motion.div>

        {/* QR Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.15, duration: 0.6 }}
          className="flex flex-col items-center pt-2"
        >
          <div className="rounded-2xl bg-white p-3 shadow-lg shadow-white/5">
            <img src={vibeHubQr} alt="Vibe Hub QR Code" className="w-36 h-36" />
          </div>
        </motion.div>

        {/* Footer badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="flex justify-center pt-2 pb-4"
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
