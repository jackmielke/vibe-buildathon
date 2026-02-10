import { motion } from "framer-motion";
import logoFt from "@/assets/logo-ft.png";
import logoCursor from "@/assets/logo-cursor.png";
import floatingCastle from "@/assets/floating-castle.png";
import lovableHeart from "@/assets/lovable-heart.png";
import logoBolt from "@/assets/logo-bolt.png";

interface FloatingItem {
  src: string;
  alt: string;
  size: string;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  yRange: [number, number, number];
  xRange: [number, number, number];
  rotateRange: [number, number, number];
  yDuration: number;
  xDuration: number;
  rotateDuration: number;
  delay: number;
  opacity: number;
}

const items: FloatingItem[] = [
  {
    src: logoFt,
    alt: "Frontier Tower logo",
    size: "w-10 sm:w-14",
    position: { top: "18%", left: "8%" },
    yRange: [0, -12, 0],
    xRange: [0, 6, 0],
    rotateRange: [-3, 3, -3],
    yDuration: 8,
    xDuration: 10,
    rotateDuration: 12,
    delay: 2.4,
    opacity: 0.7,
  },
  {
    src: logoCursor,
    alt: "Cursor logo",
    size: "w-8 sm:w-12",
    position: { top: "35%", right: "12%" },
    yRange: [0, -10, 0],
    xRange: [0, -5, 0],
    rotateRange: [2, -2, 2],
    yDuration: 9,
    xDuration: 11,
    rotateDuration: 10,
    delay: 2.8,
    opacity: 0.6,
  },
  {
    src: floatingCastle,
    alt: "Floating castle",
    size: "w-20 sm:w-28",
    position: { bottom: "22%", left: "5%" },
    yRange: [0, -18, 0],
    xRange: [0, 5, 0],
    rotateRange: [-1, 1, -1],
    yDuration: 10,
    xDuration: 13,
    rotateDuration: 14,
    delay: 2.6,
    opacity: 0.5,
  },
  {
    src: lovableHeart,
    alt: "Lovable heart",
    size: "w-8 sm:w-11",
    position: { top: "60%", right: "28%" },
    yRange: [0, -14, 0],
    xRange: [0, 7, 0],
    rotateRange: [-4, 4, -4],
    yDuration: 7,
    xDuration: 9,
    rotateDuration: 11,
    delay: 3.0,
    opacity: 0.65,
  },
  {
    src: logoBolt,
    alt: "Bolt logo",
    size: "w-9 sm:w-12",
    position: { top: "12%", right: "35%" },
    yRange: [0, -10, 0],
    xRange: [0, -6, 0],
    rotateRange: [3, -3, 3],
    yDuration: 8.5,
    xDuration: 10.5,
    rotateDuration: 9,
    delay: 2.5,
    opacity: 0.55,
  },
];

const FloatingAssets = () => {
  return (
    <>
      {items.map((item, i) => (
        <motion.div
          key={i}
          className="absolute z-20 pointer-events-none"
          style={item.position}
          initial={{ opacity: 0, scale: 0.6 }}
          exit={{ opacity: 0, scale: 0.3, transition: { duration: 0.4 } }}
          animate={{
            opacity: item.opacity,
            scale: 1,
            y: item.yRange,
            x: item.xRange,
            rotate: item.rotateRange,
          }}
          transition={{
            opacity: { duration: 0.8, delay: item.delay },
            scale: { duration: 0.8, delay: item.delay },
            y: { duration: item.yDuration, repeat: Infinity, ease: "easeInOut", delay: item.delay + 0.5 },
            x: { duration: item.xDuration, repeat: Infinity, ease: "easeInOut", delay: item.delay + 0.5 },
            rotate: { duration: item.rotateDuration, repeat: Infinity, ease: "easeInOut", delay: item.delay + 0.5 },
          }}
        >
          <img
            src={item.src}
            alt={item.alt}
            className={`${item.size} h-auto drop-shadow-lg`}
          />
        </motion.div>
      ))}
    </>
  );
};

export default FloatingAssets;
