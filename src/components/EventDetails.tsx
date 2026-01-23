import { motion } from "framer-motion";
import { Zap, Users, Coffee, Rocket } from "lucide-react";

const features = [
  {
    icon: Rocket,
    title: "Build Something Real",
    description: "From idea to shipped product in one weekend. We provide the space, you bring the vision.",
    color: "text-primary",
  },
  {
    icon: Users,
    title: "Find Your Team",
    description: "Connect with designers, developers, and dreamers. Solo or squad, everyone's welcome.",
    color: "text-secondary",
  },
  {
    icon: Coffee,
    title: "Fuel & Vibes",
    description: "Great food, endless coffee, and music to keep you in the zone. We've got you covered.",
    color: "text-accent",
  },
  {
    icon: Zap,
    title: "Level Up",
    description: "Learn from mentors, get feedback, and push your skills to new heights.",
    color: "text-primary",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const EventDetails = () => {
  return (
    <section className="relative py-32 bg-background">
      {/* Background accent */}
      <div className="absolute inset-0 bg-cosmic opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">What to </span>
            <span className="text-gradient-teal">Expect</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A weekend designed for builders who want to create without limits. 
            We handle the logistics so you can focus on what matters.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="card-glass rounded-2xl p-8 h-full transition-all duration-300 hover:bg-card/70 hover:border-primary/30">
                <div className={`w-14 h-14 rounded-xl bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default EventDetails;
