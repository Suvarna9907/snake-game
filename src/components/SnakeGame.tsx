import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 0, y: -1 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const gameLoopRef = useRef<number>(null);
  const lastTimeRef = useRef<number>(0);
  const speedRef = useRef(INITIAL_SPEED);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    speedRef.current = INITIAL_SPEED;
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
        break;
      case 'p':
      case 'P':
        setIsPaused(prev => !prev);
        break;
    }
  }, [direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = useCallback((time: number) => {
    if (gameOver || isPaused) return;

    if (time - lastTimeRef.current < speedRef.current) {
      gameLoopRef.current = requestAnimationFrame(update);
      return;
    }

    lastTimeRef.current = time;
    setDirection(nextDirection);

    setSnake(prevSnake => {
      const newHead = {
        x: prevSnake[0].x + nextDirection.x,
        y: prevSnake[0].y + nextDirection.y,
      };

      // Wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
        speedRef.current = Math.max(50, speedRef.current - SPEED_INCREMENT);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });

    gameLoopRef.current = requestAnimationFrame(update);
  }, [gameOver, isPaused, nextDirection, food, generateFood, highScore]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(update);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [update]);

  // Render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blockSize = canvas.width / GRID_SIZE;

    // Clear
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid (Subtle lines)
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * blockSize, 0);
      ctx.lineTo(i * blockSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * blockSize);
      ctx.lineTo(canvas.width, i * blockSize);
      ctx.stroke();
    }

    // Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#ff00ff';
      ctx.shadowBlur = 10;
      ctx.shadowColor = isHead ? '#00ffff' : '#ff00ff';
      ctx.fillRect(
        segment.x * blockSize + 1,
        segment.y * blockSize + 1,
        blockSize - 2,
        blockSize - 2
      );
      ctx.shadowBlur = 0;
    });

    // Food
    ctx.fillStyle = '#0f0';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#0f0';
    ctx.beginPath();
    ctx.arc(
      food.x * blockSize + blockSize / 2,
      food.y * blockSize + blockSize / 2,
      blockSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex justify-between w-full px-2 text-xl font-mono glitch-shadow-cyan">
        <div>SCORE: {score.toString().padStart(4, '0')}</div>
        <div>HIGH: {highScore.toString().padStart(4, '0')}</div>
      </div>

      <div className="relative glitch-border bg-black p-1">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="max-w-full aspect-square"
        />

        {gameOver && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-center p-6"
          >
            <h2 className="text-magenta text-4xl mb-2 glitch-shadow-cyan animate-pulse">GAME OVER</h2>
            <div className="text-cyan text-lg mb-6 tracking-widest">SYSTEM FAILURE_</div>
            <button
              onClick={resetGame}
              className="px-6 py-2 border-2 border-magenta text-magenta hover:bg-magenta hover:text-black transition-colors font-bold uppercase tracking-tighter"
            >
              REBOOT_SYSTEM
            </button>
          </motion.div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <div className="text-cyan text-4xl font-bold animate-pulse glitch-shadow-cyan">PAUSED</div>
          </div>
        )}
      </div>

      <div className="text-xs opacity-50 uppercase tracking-widest mt-2">
        USE ARROWS TO NAVIGATE // [P] TO PAUSE
      </div>
    </div>
  );
}
