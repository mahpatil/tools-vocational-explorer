import { useState } from 'react';
import { motion } from 'framer-motion';
import { COURSES } from '../../data/courses';
import { type Category, CATEGORY_LABELS, CATEGORY_EMOJIS } from '../../data/quiz';
import CourseCard from './CourseCard';

type Filter = 'all' | Category;

interface CourseExplorerProps {
  shortlistIds: Set<string>;
  onToggleShortlist: (id: string) => void;
  onBack: () => void;
  backLabel?: string;
}

const FILTERS: { value: Filter; label: string; emoji: string }[] = [
  { value: 'all', label: 'All', emoji: '🔍' },
  { value: 'trades', label: CATEGORY_LABELS.trades, emoji: CATEGORY_EMOJIS.trades },
  { value: 'agriculture', label: CATEGORY_LABELS.agriculture, emoji: CATEGORY_EMOJIS.agriculture },
  { value: 'digital', label: CATEGORY_LABELS.digital, emoji: CATEGORY_EMOJIS.digital },
  { value: 'care', label: CATEGORY_LABELS.care, emoji: CATEGORY_EMOJIS.care },
  { value: 'creative', label: CATEGORY_LABELS.creative, emoji: CATEGORY_EMOJIS.creative },
  { value: 'sport', label: CATEGORY_LABELS.sport, emoji: CATEGORY_EMOJIS.sport },
  { value: 'hospitality', label: CATEGORY_LABELS.hospitality, emoji: CATEGORY_EMOJIS.hospitality },
];

export default function CourseExplorer({ shortlistIds, onToggleShortlist, onBack, backLabel = 'Home' }: CourseExplorerProps) {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = filter === 'all'
    ? COURSES
    : COURSES.filter(c => c.category === filter || c.allCategories);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          ← {backLabel}
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Course Explorer</h1>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f.value
                ? 'bg-violet-600 text-white'
                : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            <span>{f.emoji}</span>
            <span>{f.label}</span>
          </button>
        ))}
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Showing {filtered.length} item{filtered.length !== 1 ? 's' : ''}
      </p>

      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filtered.map(course => (
          <motion.div key={course.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <CourseCard
              course={course}
              saved={shortlistIds.has(course.id)}
              onToggleSave={() => onToggleShortlist(course.id)}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
