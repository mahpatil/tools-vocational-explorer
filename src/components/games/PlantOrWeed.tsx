import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PlantOrWeedProps {
  onBack: () => void;
}

interface Question {
  emoji: string;
  name: string;
  isPlant: boolean;
  fact: string;
}

const QUESTIONS: Question[] = [
  { emoji: '🌻', name: 'Sunflower', isPlant: true, fact: 'Sunflowers can grow 3m tall and are used in cooking oil production.' },
  { emoji: '🌿', name: 'Bindweed', isPlant: false, fact: 'Bindweed wraps around crops and can halve a harvest yield.' },
  { emoji: '🥬', name: 'Broad-leaved Dock', isPlant: false, fact: 'Dock roots go 60cm deep — you must dig them out fully or they regrow.' },
  { emoji: '🌾', name: 'Winter Wheat', isPlant: true, fact: 'Winter wheat is sown in autumn and harvested the following July.' },
  { emoji: '🍀', name: 'Creeping Buttercup', isPlant: false, fact: 'Buttercup spreads by runners across wet fields and is toxic to livestock.' },
  { emoji: '🌱', name: 'Courgette seedling', isPlant: true, fact: 'Courgettes can produce fruit within 8 weeks of planting.' },
  { emoji: '🍃', name: 'Ground Elder', isPlant: false, fact: 'Ground elder was introduced by Romans and has never left Britain\'s soil.' },
  { emoji: '🪴', name: 'Potato haulm', isPlant: true, fact: 'The potato "haulm" (green top) tells farmers when tubers are ready below.' },
  { emoji: '🌲', name: 'Japanese Knotweed', isPlant: false, fact: 'Japanese knotweed is so invasive it can invalidate your house mortgage.' },
  { emoji: '🫛', name: 'Runner bean', isPlant: true, fact: 'Runner beans fix nitrogen into the soil, improving it for next year\'s crop.' },
  { emoji: '🌿', name: 'Cleavers (Goosegrass)', isPlant: false, fact: 'Cleavers\' sticky seeds cling to fleeces and reduce wool quality.' },
  { emoji: '🌼', name: 'Common Ragwort', isPlant: false, fact: 'Ragwort is poisonous to horses even when dried in hay — it must be removed.' },
  { emoji: '🥦', name: 'Kale seedling', isPlant: true, fact: 'Kale is one of the most frost-hardy vegetables — it improves after a frost.' },
  { emoji: '🪻', name: 'Oxeye Daisy', isPlant: true, fact: 'Oxeye daisies support pollinators — some farmers grow them as a cover crop.' },
];

const TIME_PER_Q = 7; // seconds per question

export default function PlantOrWeed({ onBack }: PlantOrWeedProps) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | 'timeout' | null>(null);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean[]>([]);

  const q = QUESTIONS[current];

  const advance = useCallback((wasCorrect: boolean) => {
    setAnsweredCorrectly(prev => [...prev, wasCorrect]);
    setTimeout(() => {
      setFeedback(null);
      setTimeLeft(TIME_PER_Q);
      if (current + 1 >= QUESTIONS.length) setDone(true);
      else setCurrent(c => c + 1);
    }, 1100);
  }, [current]);

  useEffect(() => {
    if (feedback || done) return;
    if (timeLeft <= 0) {
      setFeedback('timeout');
      setStreak(0);
      advance(false);
      return;
    }
    const t = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, feedback, done, advance]);

  function answer(isPlant: boolean) {
    if (feedback) return;
    const correct = isPlant === q.isPlant;
    setFeedback(correct ? 'correct' : 'wrong');
    if (correct) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
    } else {
      setStreak(0);
    }
    advance(correct);
  }

  function reset() {
    setCurrent(0);
    setScore(0);
    setStreak(0);
    setFeedback(null);
    setDone(false);
    setTimeLeft(TIME_PER_Q);
    setAnsweredCorrectly([]);
  }

  if (done) {
    const pct = Math.round((score / QUESTIONS.length) * 100);
    const bestStreak = answeredCorrectly.reduce(
      (acc, v) => ({ max: Math.max(acc.max, v ? acc.cur + 1 : 0), cur: v ? acc.cur + 1 : 0 }),
      { max: 0, cur: 0 }
    ).max;
    return (
      <div className="max-w-lg mx-auto px-4 py-8 text-center">
        <div className="text-6xl mb-4">{pct >= 80 ? '🌾' : pct >= 60 ? '🌱' : '🪱'}</div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
          {score}/{QUESTIONS.length} — {pct >= 80 ? "Green thumb certified!" : pct >= 60 ? "Good eye!" : "Keep practising!"}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Best streak: {bestStreak} in a row</p>
        <p className="text-gray-600 dark:text-gray-400 mb-6 mt-2">
          {pct >= 80
            ? "You'd make a great farmer or horticulturist — plant ID under pressure is a real on-farm skill."
            : "Identifying weeds from crops takes years of experience. That's exactly what ag college teaches!"}
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={reset} className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-colors">
            Try Again
          </button>
          <button onClick={onBack} className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors">
            More Games
          </button>
        </div>
      </div>
    );
  }

  const timerPct = (timeLeft / TIME_PER_Q) * 100;

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-4">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          ← Games
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🌱 Plant or Weed?</h1>
      </div>

      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
        <span>{current + 1}/{QUESTIONS.length}</span>
        <span className="flex items-center gap-2">
          {streak >= 3 && <span className="text-orange-500 font-bold">🔥 ×{streak}</span>}
          Score: <strong className="text-gray-900 dark:text-white">{score}</strong>
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mb-2 overflow-hidden">
        <div
          className="h-full bg-green-500 rounded-full transition-all duration-300"
          style={{ width: `${(current / QUESTIONS.length) * 100}%` }}
        />
      </div>

      {/* Timer bar */}
      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mb-4 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${timeLeft <= 2 ? 'bg-red-500' : timeLeft <= 4 ? 'bg-orange-400' : 'bg-blue-400'}`}
          animate={{ width: `${timerPct}%` }}
          transition={{ duration: 0.9, ease: 'linear' }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`bg-white dark:bg-gray-900 rounded-2xl shadow-md border-4 transition-colors p-6 text-center mb-4 ${
            feedback === 'correct' ? 'border-green-400' :
            feedback === 'wrong' || feedback === 'timeout' ? 'border-red-400' :
            'border-gray-200 dark:border-gray-700'
          }`}
        >
          <div className="text-7xl mb-3">{q.emoji}</div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{q.name}</h2>
          <p className="text-xs text-gray-400 mt-1 mb-2">⏱ {timeLeft}s</p>

          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2"
            >
              <p className={`text-base font-bold ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
                {feedback === 'correct'
                  ? `✓ Correct! It's a ${q.isPlant ? 'plant to keep' : 'weed to pull'}.`
                  : feedback === 'timeout'
                  ? `⏰ Too slow! That's ${q.isPlant ? 'a plant to keep' : 'a weed'}.`
                  : `✗ Wrong! That's ${q.isPlant ? 'a plant to keep' : 'a weed to pull'}.`}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 italic">{q.fact}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-4">
        <button
          onPointerDown={() => answer(true)}
          disabled={!!feedback}
          className="py-5 bg-green-500 hover:bg-green-600 active:bg-green-700 disabled:opacity-40 text-white rounded-2xl font-bold text-lg transition-colors touch-manipulation select-none"
        >
          ✅ Keep It!
        </button>
        <button
          onPointerDown={() => answer(false)}
          disabled={!!feedback}
          className="py-5 bg-red-500 hover:bg-red-600 active:bg-red-700 disabled:opacity-40 text-white rounded-2xl font-bold text-lg transition-colors touch-manipulation select-none"
        >
          ❌ Pull It!
        </button>
      </div>
    </div>
  );
}
