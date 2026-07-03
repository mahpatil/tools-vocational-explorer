import { motion } from 'framer-motion';
import { COURSES } from '../data/courses';

interface ShortlistProps {
  ids: Set<string>;
  onToggle: (id: string) => void;
  onClose: () => void;
}

export default function Shortlist({ ids, onToggle, onClose }: ShortlistProps) {
  const courses = COURSES.filter(c => ids.has(c.id));

  function copyText() {
    const text = `My Career Quest Shortlist:\n\n${courses.map(c => `• ${c.name} (${c.level}) — ${c.salary}`).join('\n')}`;
    navigator.clipboard.writeText(text);
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="fixed bottom-0 left-0 right-0 z-50 max-h-[80vh] bg-white dark:bg-gray-900 rounded-t-2xl shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">
            ❤️ My Shortlist ({courses.length})
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-xl"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {courses.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">
              No courses saved yet — tap ❤️ on any course to add it here
            </p>
          ) : (
            <div className="space-y-3">
              {courses.map(course => (
                <div
                  key={course.id}
                  className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
                >
                  <span className="text-2xl flex-shrink-0">{course.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{course.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{course.level} • {course.duration}</div>
                    <div className="text-xs text-green-600 dark:text-green-400 font-medium">{course.salary}</div>
                  </div>
                  <button
                    onClick={() => onToggle(course.id)}
                    className="text-rose-500 hover:text-rose-700 transition-colors flex-shrink-0"
                    aria-label="Remove"
                  >
                    ❤️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {courses.length > 0 && (
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <button
              onClick={copyText}
              className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-semibold transition-colors text-sm"
            >
              📋 Copy my shortlist to share
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
}
