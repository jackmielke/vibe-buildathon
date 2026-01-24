import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = () => {
  const targetDate = new Date("2026-02-14T10:00:00-08:00"); // 10 AM PST on Feb 14, 2026

  const calculateTimeLeft = (): TimeLeft => {
    const difference = targetDate.getTime() - new Date().getTime();
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <motion.div 
      className="inline-flex gap-2 md:gap-3 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 md:px-5 md:py-4 shadow-lg"
      animate={{
        boxShadow: [
          "0 0 20px 0px rgba(248, 113, 113, 0.15)",
          "0 0 35px 5px rgba(248, 113, 113, 0.25)",
          "0 0 20px 0px rgba(248, 113, 113, 0.15)",
        ],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {timeUnits.map((unit, index) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.55 + index * 0.1, duration: 0.4 }}
          className="flex flex-col items-center"
        >
          <div className="bg-white/10 backdrop-blur-sm border border-white/5 rounded-lg px-2 py-1.5 md:px-3 md:py-2 min-w-[40px] md:min-w-[52px]">
            <span className="text-lg md:text-2xl font-display font-bold text-white tabular-nums text-center block">
              {String(unit.value).padStart(2, "0")}
            </span>
          </div>
          <span className="text-[10px] md:text-xs text-white/70 mt-1.5 uppercase tracking-wide font-medium">
            {unit.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default CountdownTimer;
