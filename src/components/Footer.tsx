import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-border/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-display font-bold text-lg">V</span>
            </div>
            <span className="font-display font-semibold text-foreground">
              Vibe Buildathon
            </span>
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
            Made with vibes in San Francisco
          </p>

          {/* Link to Luma */}
          <a
            href="https://lu.ma/lovable-hackathon-placeholder"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors text-sm font-medium"
          >
            Register on Luma →
          </a>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
