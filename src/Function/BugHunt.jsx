import { useEffect, useRef, useState } from 'react';
import './BugHunt.css';

// A tiny runner: the dog jumps over bugs. Each bug cleared counts as "fixed".
const DOG = [
  '..........oo....',
  '.........oooo...',
  '.........ooeoo..',
  'o........ooooon.',
  'oo.......ooooo..',
  '.oooooooooooo...',
  '..oooooooooo....',
  '..oowwwwwwoo....',
  '..oo......oo....',
];
const LEGS = [
  ['..o........o....', '..o........o....'],
  ['.o..........o...', 'o............o..'],
];
const BUG = [
  '.p.....p.',
  '..p...p..',
  '..ppppp..',
  'pppepeppp',
  '..ppppp..',
  'pppppppp.',
  '.p.ppp.p.',
  'p.......p',
];
const COLORS = { o: '#ffc857', w: '#fff1cf', e: '#10132a', n: '#ff7aa8', p: '#ff7aa8' };

const PX = 4;
const HEIGHT = 200;
const GROUND = HEIGHT - 28;
const DOG_X = 36;
const DOG_H = (DOG.length + 2) * PX;
const BEST_KEY = 'bughunt-best';

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function drawSprite(ctx, rows, x, y) {
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '.') continue;
      ctx.fillStyle = COLORS[row[c]];
      ctx.fillRect(Math.round(x) + c * PX, Math.round(y) + r * PX, PX, PX);
    }
  });
}

const newGame = () => ({ y: 0, vy: 0, bugs: [], speed: 250, wait: 0.8, score: 0, time: 0 });

export default function BugHunt() {
  const canvasRef = useRef(null);
  const game = useRef(newGame());
  const status = useRef('ready');
  const [view, setView] = useState({ status: 'ready', score: 0, best: readBest() });

  const press = () => {
    if (status.current !== 'running') {
      game.current = newGame();
      status.current = 'running';
      setView((v) => ({ ...v, status: 'running', score: 0 }));
    } else if (game.current.y === 0) {
      game.current.vy = 640;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame;
    let last = performance.now();
    let onScreen = true;

    const observer = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting));
    observer.observe(canvas);

    const update = (dt) => {
      const g = game.current;
      g.time += dt;
      g.speed = Math.min(520, g.speed + 7 * dt);
      g.vy -= 2000 * dt;
      g.y = Math.max(0, g.y + g.vy * dt);
      if (g.y === 0) g.vy = 0;

      g.wait -= dt;
      if (g.wait <= 0) {
        g.bugs.push({ x: canvas.width, cleared: false });
        g.wait = 0.9 + Math.random() * 0.9;
      }

      for (const bug of g.bugs) {
        bug.x -= g.speed * dt;
        if (!bug.cleared && bug.x + BUG[0].length * PX < DOG_X) {
          bug.cleared = true;
          g.score += 1;
          setView((v) => ({ ...v, score: g.score }));
        }
        // Hitbox is a little smaller than the sprites, to feel fair.
        const overlapsX = bug.x + 6 < DOG_X + 52 && bug.x + BUG[0].length * PX - 6 > DOG_X + 8;
        if (overlapsX && g.y < BUG.length * PX - 8) {
          status.current = 'over';
          const best = Math.max(g.score, readBest());
          try {
            localStorage.setItem(BEST_KEY, String(best));
          } catch {
            // Storage can be blocked; the score just is not remembered.
          }
          setView({ status: 'over', score: g.score, best });
        }
      }
      g.bugs = g.bugs.filter((bug) => bug.x > -60);
    };

    const draw = () => {
      const g = game.current;
      ctx.clearRect(0, 0, canvas.width, HEIGHT);
      ctx.fillStyle = '#2c5445';
      ctx.fillRect(0, GROUND, canvas.width, 4);
      const scroll = (g.time * g.speed) % 48;
      for (let x = -scroll; x < canvas.width; x += 48) ctx.fillRect(x, GROUND + 12, 14, 4);

      const step = status.current === 'running' && g.y === 0 ? Math.floor(g.time * 10) % 2 : 0;
      drawSprite(ctx, [...DOG, ...LEGS[step]], DOG_X, GROUND - DOG_H - g.y);
      const bugs = status.current === 'ready' ? [{ x: canvas.width - 90 }] : g.bugs;
      bugs.forEach((bug) => drawSprite(ctx, BUG, bug.x, GROUND - BUG.length * PX));
    };

    const loop = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (canvas.width !== canvas.clientWidth) canvas.width = canvas.clientWidth;
      if (onScreen) {
        if (status.current === 'running') update(dt);
        draw();
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const onKeyDown = (event) => {
    if (['Space', 'ArrowUp', 'Enter'].includes(event.code)) {
      event.preventDefault();
      if (!event.repeat) press();
    }
  };

  return (
    <div className="bughunt panel">
      <div className="bughunt-bar">
        <p>Bugs fixed: <strong>{view.score}</strong></p>
        <p>Best: <strong>{view.best}</strong></p>
      </div>
      <button type="button" className="bughunt-screen" onPointerDown={press} onKeyDown={onKeyDown} aria-label="Play Bug Hunt. Press space or tap to jump.">
        <canvas ref={canvasRef} height={HEIGHT} />
        {view.status !== 'running' && (
          <span className="bughunt-message">
            <strong>{view.status === 'over' ? 'A bug got through!' : 'Press to start'}</strong>
            <span>{view.status === 'over' ? 'Tap or press space to retry' : 'Tap or press space to jump'}</span>
          </span>
        )}
      </button>
    </div>
  );
}
