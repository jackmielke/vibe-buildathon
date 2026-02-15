import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Play, RotateCcw, Maximize2, Minimize2 } from "lucide-react";
import astronautBalloon from "@/assets/astronaut-balloon.png";

const GRAVITY = 0.35;
const BOUNCE_VEL = -6.5;
const TICK = 1000 / 60;
const ASTRO_W = 44;
const ASTRO_H = 44;
const GAP = 120;
const PIPE_W = 40;
const PIPE_SPEED = 2.2;
const PIPE_INTERVAL = 130; // frames-worth of distance between pipes

type Pipe = { x: number; gapY: number; scored: boolean };
type GameState = "idle" | "playing" | "over";

const FlappyAstronaut = () => {
  const [fullscreen, setFullscreen] = useState(false);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const s = localStorage.getItem("flappy-astro-high");
    return s ? parseInt(s, 10) : 0;
  });
  const [renderTick, setRenderTick] = useState(0);

  const GAME_W = fullscreen ? window.innerWidth : 300;
  const GAME_H = fullscreen ? window.innerHeight : 420;

  const posRef = useRef(GAME_H / 2 - ASTRO_H / 2);
  const velRef = useRef(0);
  const pipesRef = useRef<Pipe[]>([]);
  const frameRef = useRef(0);
  const scoreRef = useRef(0);
  const gsRef = useRef<GameState>("idle");
  const loopRef = useRef(0);
  const gameWRef = useRef(GAME_W);
  const gameHRef = useRef(GAME_H);

  useEffect(() => {
    gameWRef.current = GAME_W;
    gameHRef.current = GAME_H;
  }, [GAME_W, GAME_H]);

  const spawnPipe = useCallback(() => {
    const minY = GAP / 2 + 30;
    const maxY = gameHRef.current - GAP / 2 - 30;
    const gapY = Math.random() * (maxY - minY) + minY;
    pipesRef.current.push({ x: gameWRef.current + PIPE_W, gapY, scored: false });
  }, []);

  const updateHighScore = useCallback((s: number) => {
    setHighScore((prev) => {
      if (s > prev) {
        localStorage.setItem("flappy-astro-high", String(s));
        return s;
      }
      return prev;
    });
  }, []);

  const gameLoop = useCallback(() => {
    if (gsRef.current !== "playing") return;

    velRef.current += GRAVITY;
    posRef.current += velRef.current;
    frameRef.current++;

    // Spawn pipes
    if (frameRef.current % Math.round(PIPE_INTERVAL) === 0) {
      spawnPipe();
    }

    // Move pipes & check collisions
    const astroLeft = 60;
    const astroRight = astroLeft + ASTRO_W;
    const astroTop = posRef.current;
    const astroBottom = posRef.current + ASTRO_H;

    pipesRef.current = pipesRef.current.filter((p) => {
      p.x -= PIPE_SPEED;
      // Score
      if (!p.scored && p.x + PIPE_W < astroLeft) {
        p.scored = true;
        scoreRef.current++;
        setScore(scoreRef.current);
      }
      // Collision
      const pipeLeft = p.x;
      const pipeRight = p.x + PIPE_W;
      if (astroRight > pipeLeft && astroLeft < pipeRight) {
        const inGap = astroTop > p.gapY - GAP / 2 && astroBottom < p.gapY + GAP / 2;
        if (!inGap) {
          gsRef.current = "over";
          setGameState("over");
          updateHighScore(scoreRef.current);
          return true;
        }
      }
      return p.x > -PIPE_W;
    });

    // Floor / ceiling
    if (posRef.current > gameHRef.current - ASTRO_H || posRef.current < 0) {
      posRef.current = Math.max(0, Math.min(posRef.current, gameHRef.current - ASTRO_H));
      gsRef.current = "over";
      setGameState("over");
      updateHighScore(scoreRef.current);
      return;
    }

    setRenderTick((t) => t + 1);
    loopRef.current = requestAnimationFrame(gameLoop);
  }, [spawnPipe, updateHighScore]);

  const startGame = useCallback(() => {
    posRef.current = gameHRef.current / 2 - ASTRO_H / 2;
    velRef.current = BOUNCE_VEL;
    pipesRef.current = [];
    frameRef.current = 0;
    scoreRef.current = 0;
    gsRef.current = "playing";
    setScore(0);
    setGameState("playing");
    loopRef.current = requestAnimationFrame(gameLoop);
  }, [gameLoop]);

  const handleTap = useCallback((e: React.PointerEvent | React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (gsRef.current === "idle") {
      startGame();
      return;
    }
    if (gsRef.current === "over") return;
    velRef.current = BOUNCE_VEL;
  }, [startGame]);

  useEffect(() => {
    return () => cancelAnimationFrame(loopRef.current);
  }, []);

  // Keyboard support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        if (gsRef.current === "idle") startGame();
        else if (gsRef.current === "playing") velRef.current = BOUNCE_VEL;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [startGame]);

  const containerClass = fullscreen
    ? "fixed inset-0 z-50 bg-black"
    : "relative rounded-2xl border border-white/10 overflow-hidden";

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Score bar */}
      {!fullscreen && (
        <div className="flex items-center justify-between w-full max-w-[300px]">
          <div className="flex items-center gap-1.5 text-white/70 text-sm font-display">
            🚀 <span>{score}</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-400/80 text-sm font-display">
            <Trophy className="w-4 h-4" />
            <span>{highScore}</span>
          </div>
        </div>
      )}

      <div
        className={containerClass}
        style={fullscreen ? undefined : { width: 300, height: 420 }}
        onPointerDown={handleTap}
      >
        {/* Fullscreen score overlay */}
        {fullscreen && gameState === "playing" && (
          <div className="absolute top-6 left-0 right-0 z-30 flex justify-center">
            <span className="text-white/90 text-4xl font-display font-bold drop-shadow-lg">{score}</span>
          </div>
        )}

        {/* Fullscreen toggle */}
        <button
          className="absolute top-3 right-3 z-40 p-2 rounded-lg bg-black/40 hover:bg-black/60 border border-white/10 text-white/60 hover:text-white transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            setFullscreen((f) => !f);
            if (gsRef.current === "playing") {
              gsRef.current = "over";
              setGameState("idle");
              cancelAnimationFrame(loopRef.current);
            }
          }}
        >
          {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Stars */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
          {Array.from({ length: 30 }).map((_, i) => (
            <circle
              key={i}
              cx={`${(i * 37) % 100}%`}
              cy={`${(i * 53) % 100}%`}
              r={Math.random() * 1.5 + 0.5}
              fill="white"
              opacity={0.15 + Math.random() * 0.15}
            />
          ))}
        </svg>

        {/* Pipes */}
        {pipesRef.current.map((pipe, i) => (
          <div key={i}>
            {/* Top pipe */}
            <div
              className="absolute bg-gradient-to-b from-teal-500/60 to-teal-700/60 border border-teal-400/30 rounded-b-md"
              style={{
                left: pipe.x,
                top: 0,
                width: PIPE_W,
                height: pipe.gapY - GAP / 2,
              }}
            />
            {/* Bottom pipe */}
            <div
              className="absolute bg-gradient-to-t from-teal-500/60 to-teal-700/60 border border-teal-400/30 rounded-t-md"
              style={{
                left: pipe.x,
                top: pipe.gapY + GAP / 2,
                width: PIPE_W,
                height: (fullscreen ? window.innerHeight : 420) - (pipe.gapY + GAP / 2),
              }}
            />
          </div>
        ))}

        {/* Astronaut */}
        <img
          src={astronautBalloon}
          alt="Astronaut"
          className="absolute pointer-events-none"
          style={{
            width: ASTRO_W,
            height: ASTRO_H,
            left: 60,
            top: posRef.current,
            objectFit: "contain",
            transform: `rotate(${Math.min(Math.max(velRef.current * 3, -30), 45)}deg)`,
            transition: "transform 0.1s",
          }}
        />

        {/* Idle overlay */}
        {gameState === "idle" && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Play className="w-10 h-10 text-white/80 mb-2" />
            <p className="text-white/80 font-display font-semibold text-sm">Tap to Play!</p>
            <p className="text-white/40 text-xs mt-1">Dodge the pipes</p>
          </motion.div>
        )}

        {/* Game over */}
        {gameState === "over" && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-white font-display font-bold text-3xl mb-1">{score}</p>
            {score === highScore && score > 0 && (
              <p className="text-amber-400 text-xs font-semibold mb-3">🏆 New High Score!</p>
            )}
            {fullscreen && (
              <p className="text-white/50 text-sm mb-1">Best: {highScore}</p>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </motion.div>
        )}
      </div>

      {!fullscreen && <p className="text-white/30 text-xs">Tap to flap! Press fullscreen for the real experience.</p>}
    </div>
  );
};

export default FlappyAstronaut;
