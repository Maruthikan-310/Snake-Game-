import React, { useState, useEffect, useCallback } from 'react';
import { Terminal } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_SPEED = 120;
const DIRECTIONS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
};

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(DIRECTIONS.ArrowRight);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  
  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(DIRECTIONS.ArrowRight);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setHasStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      if (!hasStarted) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
          resetGame();
        }
        return;
      }

      const key = e.key as keyof typeof DIRECTIONS;
      if (DIRECTIONS[key]) {
        const newDirection = DIRECTIONS[key];
        setDirection(prev => {
          // Prevent 180 degree turns
          if (prev.x !== 0 && newDirection.x !== 0 && prev.x !== newDirection.x) return prev;
          if (prev.y !== 0 && newDirection.y !== 0 && prev.y !== newDirection.y) return prev;
          return newDirection;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted]);

  useEffect(() => {
    if (isGameOver || !hasStarted) return;

    const gameLoop = setInterval(() => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        };

        // Wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, INITIAL_SPEED);

    return () => clearInterval(gameLoop);
  }, [direction, food, isGameOver, hasStarted, generateFood]);

  return (
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 p-2 neon-border-cyan bg-black">
        <div className="flex items-center gap-2">
          <Terminal className="w-6 h-6 text-cyan-400" />
          <h1 className="text-xl md:text-2xl font-pixel text-cyan-400 glitch-text" data-text="SNAKE.EXE">
            SNAKE.EXE
          </h1>
        </div>
        <div className="text-fuchsia-500 font-pixel">
          SCORE:{score.toString().padStart(4, '0')}
        </div>
      </div>

      {/* Game Board Container */}
      <div className="relative aspect-square w-full neon-border-cyan bg-[#050505] overflow-hidden flex items-center justify-center p-1 sm:p-2 lg:p-4">
        
        {/* The Grid */}
        <div 
          className="relative w-full h-full bg-[#000000]"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
            border: '1px solid rgba(0, 255, 255, 0.1)'
          }}
        >
          {/* Render Food */}
          <div
             style={{
               gridColumn: food.x + 1,
               gridRow: food.y + 1,
             }}
             className="bg-fuchsia-500 shadow-[0_0_10px_#ff00ff] z-10 m-[1px] animate-pulse rounded-sm"
          />

          {/* Render Snake */}
          {snake.map((segment, i) => (
             <div
               key={`${segment.x}-${segment.y}-${i}`}
               style={{
                 gridColumn: segment.x + 1,
                 gridRow: segment.y + 1,
               }}
               className={`m-[1px] ${i === 0 ? 'bg-cyan-300' : 'bg-cyan-500'} shadow-[0_0_8px_#00ffff] rounded-sm`}
             />
          ))}
        </div>

        {/* Overlays */}
        {!hasStarted && !isGameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center p-4 text-center">
            <h2 className="text-2xl font-pixel text-cyan-400 mb-6 animate-pulse">SYSTEM READY</h2>
            <p className="text-fuchsia-400 mt-4 font-mono text-lg">PRESS ANY KEY (W/A/S/D or Arrows) TO START</p>
          </div>
        )}

        {isGameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-90 flex flex-col items-center justify-center p-8 border-4 border-fuchsia-600 z-20">
            <h2 className="text-3xl md:text-5xl font-pixel text-fuchsia-500 mb-2 glitch-text" data-text="FATAL ERROR">
              FATAL ERROR
            </h2>
            <div className="text-cyan-400 text-xl font-mono mb-8 border-b border-cyan-400 pb-2">
              ENTITY TERMINATED // SCORE: {score}
            </div>
            <button
              onClick={resetGame}
              className="px-6 py-3 font-pixel text-black bg-cyan-400 hover:bg-cyan-300 neon-border-cyan transition-colors"
            >
              REBOOT_SYSTEM
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
