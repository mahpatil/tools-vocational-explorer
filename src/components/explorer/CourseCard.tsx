import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Course } from '../../data/courses';
import { CATEGORY_LABELS, CATEGORY_COLORS } from '../../data/quiz';

interface CourseCardProps {
  course: Course;
  saved: boolean;
  onToggleSave: () => void;
}

export default function CourseCard({ course, saved, onToggleSave }: CourseCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col">
      <div className="p-4 flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{course.emoji}</span>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-tight">
                {course.name}
              </h3>
              <span className={`inline-block mt-0.5 text-xs font-medium text-white px-2 py-0.5 rounded-full ${CATEGORY_COLORS[course.category]}`}>
                {CATEGORY_LABELS[course.category]}
              </span>
            </div>
          </div>
          <button
            onClick={onToggleSave}
            aria-label={saved ? 'Remove from shortlist' : 'Add to shortlist'}
            className="text-xl flex-shrink-0 hover:scale-110 transition-transform"
          >
            {saved ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="flex flex-wrap gap-1 mb-2">
          {course.popular && (
            <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full font-medium">
              🔥 Popular
            </span>
          )}
          <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">
            {course.level}
          </span>
          <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">
            {course.duration}
          </span>
        </div>

        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-2">
          {course.description}
        </p>

        {course.aiImpact && (
          <div className="flex items-start gap-1.5 bg-violet-50 dark:bg-violet-900/20 border border-violet-100 dark:border-violet-800 rounded-lg px-2.5 py-1.5">
            <span className="text-xs">🤖</span>
            <p className="text-xs text-violet-700 dark:text-violet-300 leading-snug">{course.aiImpact}</p>
          </div>
        )}
      </div>

      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full px-4 py-2 text-xs text-violet-600 dark:text-violet-400 font-medium hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors border-t border-gray-100 dark:border-gray-800 text-left flex items-center justify-between"
      >
        <span>Day in the life</span>
        <span>{expanded ? '▲' : '▼'}</span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <ul className="px-4 py-3 space-y-1 border-t border-gray-100 dark:border-gray-800">
              {course.dayInLife.map((item, i) => (
                <li key={i} className="text-xs text-gray-600 dark:text-gray-400 flex gap-2">
                  <span className="text-violet-500 mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="px-4 pb-3 text-xs text-gray-500 dark:text-gray-500">
              📍 {course.providers.join(', ')}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
