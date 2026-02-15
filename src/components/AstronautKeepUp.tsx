import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Rocket, Trophy, Play, RotateCcw } from "lucide-react";
import astronautBalloon from "@/assets/astronaut-balloon.png";

const GRAVITY = 0.4;
const BOUNCE_VELOCITY = -9;
const TICK_MS = 16;
const GAME_WIDTH = 300;
const GAME_HEIGHT = 420;
const ASTRO_SIZE = 64;
const FLOOR_Y = GAME_HEIGHT - ASTRO_SIZE;

type GameState = "idle" | "playing" | "over";

const AstronautKeepUp = () => {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem("astro-keepup-high");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [posY, setPosY] = useState(FLOOR_Y / 2);
  const [bounceKey, setBounceKey] = useState(0);

  const velRef = useRef(0);
  const posRef = useRef(FLOOR_Y / 2);
  const scoreRef = useRef(0);
  const gameStateRef = useRef<GameState>("idle");
  const loopRef = useRef<number>(0);
  const startTimeRef = useRef(0);

  const updateHighScore = useCallback((s: number) => {
    setHighScore((prev) => {
      if (s > prev) {
        localStorage.setItem("astro-keepup-high", String(s));
        return s;
      }
      return prev;
    });
  }, []);

  const gameLoop = useCallback(() => {
    if (gameStateRef.current !== "playing") return;

    velRef.current += GRAVITY;
    posRef.current += velRef.current;

    // Score is time airborne in tenths of seconds
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 100);
    scoreRef.current = elapsed;
    setScore(elapsed);

    // Hit the floor → game over
    if (posRef.current >= FLOOR_Y) {
      posRef.current = FLOOR_Y;
      gameStateRef.current = "over";
      setGameState("over");
      setPosY(FLOOR_Y);
      updateHighScore(scoreRef.current);
      return;
    }

    // Ceiling clamp
    if (posRef.current < 0) {
      posRef.current = 0;
      velRef.current = Math.abs(velRef.current) * 0.3;
    }

    setPosY(posRef.current);
    loopRef.current = requestAnimationFrame(gameLoop);
  }, [updateHighScore]);

  const startGame = useCallback(() => {
    posRef.current = FLOOR_Y / 2;
    velRef.current = BOUNCE_VELOCITY;
    scoreRef.current = 0;
    startTimeRef.current = Date.now();
    gameStateRef.current = "playing";
    setScore(0);
    setPosY(FLOOR_Y / 2);
    setGameState("playing");
    setBounceKey((k) => k + 1);
    loopRef.current = requestAnimationFrame(gameLoop);
  }, [gameLoop]);

  const handleTap = useCallback(() => {
    if (gameStateRef.current === "idle") {
      startGame();
      return;
    }
    if (gameStateRef.current === "over") return;
    velRef.current = BOUNCE_VELOCITY;
    setBounceKey((k) => k + 1);
  }, [startGame]);

  useEffect(() => {
    return () => cancelAnimationFrame(loopRef.current);
  }, []);

  const displayScore = (s: number) => (s / 10).toFixed(1) + "s";

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Score bar */}
      <div className="flex items-center justify-between w-full max-w-[300px]">
        <div className="flex items-center gap-1.5 text-white/70 text-sm font-display">
          <Rocket className="w-4 h-4" />
          <span>{displayScore(score)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400/80 text-sm font-display">
          <Trophy className="w-4 h-4" />
          <span>{displayScore(highScore)}</span>
        </div>
      </div>

      {/* Game area */}
      <div
        className="relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm overflow-hidden cursor-pointer select-none"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
        onPointerDown={(e) => {
          e.preventDefault();
          handleTap();
        }}
      >
        {/* Stars background */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/20"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Floor line */}
        <div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{ top: FLOOR_Y + ASTRO_SIZE / 2 }}
        />

        {/* Astronaut */}
        <motion.img
          key={bounceKey}
          src={astronautBalloon}
          alt="Astronaut"
          className="absolute pointer-events-none"
          style={{
            width: ASTRO_SIZE,
            height: ASTRO_SIZE,
            left: (GAME_WIDTH - ASTRO_SIZE) / 2,
            top: posY,
            objectFit: "contain",
          }}
          animate={{
            rotate: velRef.current < 0 ? -15 : 10,
            scale: velRef.current < 0 ? 1.1 : 1,
          }}
          transition={{ duration: 0.2 }}
        />

        {/* Idle overlay */}
        {gameState === "idle" && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Play className="w-10 h-10 text-white/80 mb-2" />
            <p className="text-white/80 font-display font-semibold text-sm">
              Tap to Play!
            </p>
            <p className="text-white/40 text-xs mt-1">Keep the astronaut airborne</p>
          </motion.div>
        )}

        {/* Game over overlay */}
        {gameState === "over" && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-white font-display font-bold text-lg mb-1">
              {displayScore(score)}
            </p>
            {score === highScore && score > 0 && (
              <p className="text-amber-400 text-xs font-semibold mb-2">🏆 New High Score!</p>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </motion.div>
        )}
      </div>

      <p className="text-white/30 text-xs">Tap the box to bounce!</p>
    </div>
  );
};

export default AstronautKeepUp;
