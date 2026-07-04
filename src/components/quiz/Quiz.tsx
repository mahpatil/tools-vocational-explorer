import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QUIZ_QUESTIONS, type Category } from '../../data/quiz';

interface QuizProps {
  onComplete: (scores: Record<Category, number>) => void;
  onBack: () => void;
}

export default function Quiz({ onComplete, onBack }: QuizProps) {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<Category, number>>({
    trades: 0, agriculture: 0, digital: 0, care: 0, creative: 0, sport: 0, hospitality: 0,
  });
  const [direction, setDirection] = useState(1);
  // Ref-based guard: blocks clicks while Framer Motion exit animation is in DOM.
  // useRef is used (not useState) so the write is visible to stale closures instantly.
  const transitioning = useRef(false);

  const question = QUIZ_QUESTIONS[current];
  const progress = ((current) / QUIZ_QUESTIONS.length) * 100;

  function pick(option: (typeof QUIZ_QUESTIONS)[0]['options'][0]) {
    if (transitioning.current) return;
    transitioning.current = true;

    const newScores = { ...scores };
    for (const [cat, weight] of Object.entries(option.weights)) {
      newScores[cat as Category] = (newScores[cat as Category] || 0) + (weight as number);
    }

    if (current + 1 >= QUIZ_QUESTIONS.length) {
      onComplete(newScores);
    } else {
      setScores(newScores);
      setDirection(1);
      setCurrent(c => c + 1);
      // Re-enable after exit (0.3s) + enter (0.3s) animations complete
      setTimeout(() => { transitioning.current = false; }, 700);
    }
  }

  if (!question) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button
          onPointerDown={onBack}
          className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors touch-manipulation"
        >
          ← Home
        </button>
        <div className="flex-1">
          <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-1">
            <span>Question {current + 1} of {QUIZ_QUESTIONS.length}</span>
            <span>{Math.round(progress)}% done</span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 to-purple-600 rounded-full"
              animate={{ width: `${progress + (100 / QUIZ_QUESTIONS.length)}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 sm:p-8 mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white text-center">
              {question.question}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {question.options.map((option, i) => (
              <motion.button
                key={i}
                onPointerDown={() => pick(option)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-white dark:bg-gray-900 hover:bg-violet-50 dark:hover:bg-violet-900/20 border-2 border-gray-200 dark:border-gray-700 hover:border-violet-400 dark:hover:border-violet-500 rounded-2xl p-4 sm:p-5 text-left transition-all cursor-pointer group"
              >
                <div className="text-3xl sm:text-4xl mb-2 group-hover:scale-110 transition-transform inline-block">
                  {option.emoji}
                </div>
                <div className="font-semibold text-gray-800 dark:text-gray-200 text-sm sm:text-base leading-snug">
                  {option.label}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
