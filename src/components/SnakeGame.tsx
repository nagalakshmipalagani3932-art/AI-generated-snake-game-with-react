import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood();
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, 150);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-black border-4 border-cyan-500 shadow-[8px_8px_0_#ff00ff] animate-flicker">
      <div className="flex justify-between w-full mb-6 px-2 items-end font-pixel">
        <div className="text-cyan-400 text-xl font-black tracking-tighter animate-glitch">
          SCORE: <span className="text-white">{score}</span>
        </div>
        <div className="text-magenta-500 text-[10px] uppercase tracking-widest animate-pulse pb-1">
          {isPaused ? '[[PAUSED]]' : '[[ACTIVE]]'}
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-magenta-500 overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Grid lines for that retro feel */}
        <div className="absolute inset-0 pointer-events-none opacity-20" 
             style={{ 
               backgroundImage: 'linear-gradient(#ff00ff 1px, transparent 1px), linear-gradient(90deg, #ff00ff 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }} 
        />

        {/* Snake segments */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={{ scale: 0, rotate: 45 }}
            animate={{ scale: 1, rotate: 0 }}
            className={`absolute shadow-[0_0_10px_#00ffff] ${
              i === 0 ? 'bg-cyan-400 z-10' : 'bg-cyan-900 border border-cyan-400/30'
            }`}
            style={{
              width: '20px',
              height: '20px',
              left: segment.x * 20,
              top: segment.y * 20,
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            scale: [1, 1.5, 1],
            backgroundColor: ['#ff00ff', '#00ffff', '#ff00ff']
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="absolute shadow-[0_0_15px_#ff00ff]"
          style={{
            width: '14px',
            height: '14px',
            left: food.x * 20 + 3,
            top: food.y * 20 + 3,
          }}
        />

        {/* Game Over Overlay */}
        <AnimatePresence>
          {isGameOver && (
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 font-pixel"
            >
              <h2 className="text-2xl font-black text-magenta-500 mb-6 tracking-tighter animate-glitch">FATAL_ERROR</h2>
              <p className="text-cyan-400 mb-8 text-xs">SCORE_RECOVERED: {score}</p>
              <button
                onClick={resetGame}
                className="px-6 py-3 bg-magenta-500 text-black font-bold border-b-4 border-r-4 border-cyan-500 hover:bg-magenta-400 active:translate-y-1 active:translate-x-1 active:border-0 transition-all"
              >
                REBOOT_SYSTEM
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Overlay */}
        <AnimatePresence>
          {isPaused && !isGameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[2px] font-pixel"
            >
              <button
                onClick={() => setIsPaused(false)}
                className="group flex flex-col items-center gap-6"
              >
                <div className="w-16 h-16 bg-cyan-500 border-4 border-magenta-500 flex items-center justify-center shadow-[8px_8px_0_#ff00ff] group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[20px] border-l-black border-b-[10px] border-b-transparent ml-1" />
                </div>
                <span className="text-cyan-400 text-[8px] tracking-widest animate-glitch">INITIATE_SEQUENCE (SPACE)</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-6 text-magenta-500 text-[8px] font-pixel uppercase tracking-widest opacity-70">
        CTRL: ARROWS // PAUSE: SPACE
      </div>
    </div>

  );
};
