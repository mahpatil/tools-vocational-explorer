import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { type Category, CATEGORY_LABELS, CATEGORY_EMOJIS, CATEGORY_GRADIENTS } from '../../data/quiz';
import { COURSES } from '../../data/courses';
import CourseCard from '../explorer/CourseCard';

interface QuizResultProps {
  scores: Record<Category, number>;
  shortlistIds: Set<string>;
  onToggleShortlist: (id: string) => void;
  onExplore: () => void;
  onBack: () => void;
}

export default function QuizResult({ scores, shortlistIds, onToggleShortlist, onExplore, onBack }: QuizResultProps) {
  const sorted = (Object.entries(scores) as [Category, number][])
    .sort((a, b) => b[1] - a[1])
    .filter(([, score]) => score > 0);

  const [top1, top2] = sorted;

  useEffect(() => {
    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    } catch {
      // confetti is non-critical
    }
  }, []);

  const recommended = COURSES.filter(
    c => top1 && (c.category === top1[0] || (top2 && c.category === top2[0]))
  ).slice(0, 6);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <div className="text-5xl mb-3">🎉</div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Your results are in!
        </h1>
        <p className="text-gray-600 dark:text-gray-400">Here are your top vocational matches</p>
      </motion.div>

      {top1 && (
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {[top1, top2].filter(Boolean).map(([cat], i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 + 0.3 }}
              className={`bg-gradient-to-br ${CATEGORY_GRADIENTS[cat as Category]} rounded-2xl p-6 text-white shadow-lg`}
            >
              {i === 0 && (
                <div className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                  🥇 Top Match
                </div>
              )}
              {i === 1 && (
                <div className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                  🥈 Runner Up
                </div>
              )}
              <div className="text-4xl mb-2">{CATEGORY_EMOJIS[cat as Category]}</div>
              <h2 className="text-2xl font-bold">{CATEGORY_LABELS[cat as Category]}</h2>
            </motion.div>
          ))}
        </div>
      )}

      {recommended.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Courses recommended for you
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {recommended.map(course => (
              <CourseCard
                key={course.id}
                course={course}
                saved={shortlistIds.has(course.id)}
                onToggleSave={() => onToggleShortlist(course.id)}
              />
            ))}
          </div>
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onPointerDown={onExplore}
          className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-semibold transition-colors touch-manipulation"
        >
          Browse All Courses →
        </button>
        <button
          onPointerDown={onBack}
          className="px-6 py-3 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold transition-colors touch-manipulation"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
