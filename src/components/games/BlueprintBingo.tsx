import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BlueprintBingoProps {
  onBack: () => void;
}

interface Room {
  id: string;
  label: string;
  shortLabel: string;
  w: number; // metres
  h: number;
  // SVG layout (in a 10×8 grid of metre units)
  x: number;
  y: number;
}

const ROOMS: Room[] = [
  { id: 'living',   label: 'Living Room',   shortLabel: 'Living',   w: 5.2, h: 4.1, x: 0,   y: 0   },
  { id: 'kitchen',  label: 'Kitchen',        shortLabel: 'Kitchen',  w: 3.8, h: 3.2, x: 5.2, y: 0   },
  { id: 'bedroom1', label: 'Main Bedroom',   shortLabel: 'Bed 1',    w: 4.4, h: 3.6, x: 0,   y: 4.1 },
  { id: 'bedroom2', label: 'Bedroom 2',      shortLabel: 'Bed 2',    w: 3.1, h: 2.9, x: 4.4, y: 4.1 },
  { id: 'bathroom', label: 'Bathroom',       shortLabel: 'Bath',     w: 1.5, h: 3.6, x: 7.5, y: 4.1 },
  { id: 'hallway',  label: 'Hallway',        shortLabel: 'Hall',     w: 1.5, h: 4.1, x: 7.5, y: 0   },
];

// SVG canvas: 9m wide × 7.7m tall
const SVG_W = 9;
const SVG_H = 7.7;

interface Question {
  question: string;
  answer: string;
  hint: string;
}

const QUESTIONS: Question[] = [
  { question: 'Which room is 5.2m wide?', answer: 'living', hint: 'Width is the horizontal dimension.' },
  { question: 'Which room has the largest floor area?', answer: 'living', hint: 'Area = width × depth. Multiply each room out.' },
  { question: 'Which room is exactly 3.2m deep?', answer: 'kitchen', hint: 'Depth is the vertical dimension on the plan.' },
  { question: 'What\'s the area of the Main Bedroom? Tap it.', answer: 'bedroom1', hint: '4.4 × 3.6 = 15.84 m²' },
  { question: 'Which room has an area under 5.5 m²?', answer: 'bathroom', hint: '1.5 × 3.6 = 5.4 m²' },
  { question: 'Which two rooms share the longest wall? Tap either.', answer: 'bedroom1', hint: 'Bed 1 and Bed 2 share a 3.6m tall wall.' },
  { question: 'The hallway is 1.5m wide. Which room is the same width?', answer: 'bathroom', hint: 'Check the width (horizontal) on the right side.' },
  { question: 'Which room is wider than it is deep?', answer: 'kitchen', hint: '3.8m wide × 3.2m deep — wider side wins.' },
];

const TOTAL_TIME = 55;

export default function BlueprintBingo({ onBack }: BlueprintBingoProps) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | 'timeout' | null>(null);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [hovered, setHovered] = useState<string | null>(null);

  const q = QUESTIONS[current];

  const advance = useCallback((wasCorrect: boolean) => {
    if (wasCorrect) setScore(s => s + 1);
    setTimeout(() => {
      setFeedback(null);
      setSelected(null);
      if (current + 1 >= QUESTIONS.length) setDone(true);
      else setCurrent(c => c + 1);
    }, 1000);
  }, [current]);

  useEffect(() => {
    if (feedback || done) return;
    if (timeLeft <= 0) {
      setFeedback('timeout');
      advance(false);
      return;
    }
    const t = setTimeout(() => setTimeLeft(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, feedback, done, advance]);

  function answer(roomId: string) {
    if (feedback) return;
    setSelected(roomId);
    const correct = roomId === q.answer;
    setFeedback(correct ? 'correct' : 'wrong');
    advance(correct);
  }

  function reset() {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFeedback(null);
    setDone(false);
    setTimeLeft(TOTAL_TIME);
  }

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-4 py-8 text-center">
        <div className="text-6xl mb-4">{score >= 6 ? '📐' : score >= 4 ? '🏗️' : '📏'}</div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {score}/{QUESTIONS.length} correct!
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {score >= 6
            ? 'Excellent blueprint reading! Calculating areas and reading dimensions is core to carpentry and construction.'
            : 'Blueprint reading takes practice — area calculations, room dimensions, and shared walls are all taught in construction courses!'}
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={reset} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors">
            Try Again
          </button>
          <button onClick={onBack} className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors">
            More Games
          </button>
        </div>
      </div>
    );
  }

  // SVG scale: fit into 320px wide
  const scale = 320 / SVG_W;

  function roomFill(room: Room) {
    if (selected === room.id && feedback === 'correct') return '#166534';
    if (selected === room.id && (feedback === 'wrong')) return '#7f1d1d';
    if (q.answer === room.id && feedback && feedback !== 'correct') return '#14532d';
    if (hovered === room.id && !feedback) return '#312e81';
    return '#1e1b4b';
  }

  function roomStroke(room: Room) {
    if (selected === room.id && feedback === 'correct') return '#4ade80';
    if (selected === room.id && feedback === 'wrong') return '#f87171';
    if (q.answer === room.id && feedback && feedback !== 'correct') return '#4ade80';
    return '#818cf8';
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-4">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          ← Games
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">📐 Blueprint Bingo</h1>
      </div>

      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-3">
        <span>Q {current + 1}/{QUESTIONS.length}</span>
        <span className="flex items-center gap-2">
          <span className={`font-bold tabular-nums ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-gray-700 dark:text-gray-300'}`}>
            ⏱ {timeLeft}s
          </span>
          · Score: <strong className="text-gray-900 dark:text-white">{score}</strong>
        </span>
      </div>

      {/* Timer bar */}
      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mb-4 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${timeLeft <= 10 ? 'bg-red-500' : 'bg-blue-500'}`}
          animate={{ width: `${(timeLeft / TOTAL_TIME) * 100}%` }}
          transition={{ duration: 0.9, ease: 'linear' }}
        />
      </div>

      {/* SVG Floor Plan */}
      <div className="bg-indigo-950 rounded-2xl p-3 mb-4 overflow-hidden">
        <p className="text-xs text-indigo-400 font-mono mb-2 text-center tracking-wider">2-BED HOUSE — FLOOR PLAN (tap a room)</p>
        <svg
          viewBox={`0 0 ${SVG_W * scale} ${SVG_H * scale}`}
          className="w-full"
          style={{ maxHeight: 240 }}
        >
          {ROOMS.map(room => {
            const rx = room.x * scale;
            const ry = room.y * scale;
            const rw = room.w * scale;
            const rh = room.h * scale;
            return (
              <g
                key={room.id}
                onClick={() => !feedback && answer(room.id)}
                onMouseEnter={() => setHovered(room.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: feedback ? 'default' : 'pointer' }}
              >
                <rect
                  x={rx + 1} y={ry + 1}
                  width={rw - 2} height={rh - 2}
                  fill={roomFill(room)}
                  stroke={roomStroke(room)}
                  strokeWidth={selected === room.id || (q.answer === room.id && feedback) ? 2.5 : 1.5}
                  rx={3}
                />
                {/* Room label */}
                <text
                  x={rx + rw / 2} y={ry + rh / 2 - 5}
                  textAnchor="middle"
                  fontSize={Math.min(11, rw * 0.22)}
                  fill="#c7d2fe"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {room.shortLabel}
                </text>
                {/* Dimensions */}
                <text
                  x={rx + rw / 2} y={ry + rh / 2 + 9}
                  textAnchor="middle"
                  fontSize={Math.min(9, rw * 0.18)}
                  fill="#818cf8"
                  fontFamily="monospace"
                >
                  {room.w}×{room.h}m
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className={`bg-white dark:bg-gray-900 rounded-2xl p-4 border-2 transition-colors ${
            feedback === 'correct' ? 'border-green-400' :
            feedback === 'wrong' || feedback === 'timeout' ? 'border-red-400' :
            'border-gray-200 dark:border-gray-800'
          }`}
        >
          <p className="text-center font-semibold text-gray-900 dark:text-white">{q.question}</p>
          {feedback && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-center">
              <p className={`font-bold text-sm ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
                {feedback === 'correct'
                  ? `✓ Correct! — ${ROOMS.find(r => r.id === q.answer)?.label}`
                  : feedback === 'timeout'
                  ? `⏰ Time! — ${ROOMS.find(r => r.id === q.answer)?.label}`
                  : `✗ No — it's the ${ROOMS.find(r => r.id === q.answer)?.label}`}
              </p>
              <p className="text-xs text-gray-400 mt-1">{q.hint}</p>
            </motion.div>
          )}
          {!feedback && (
            <p className="text-xs text-indigo-400 text-center mt-2">Tap the correct room on the plan above</p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
