import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAREERS } from '../../data/dayInLife';

interface DayInLifeProps {
  onBack: () => void;
}

export default function DayInLife({ onBack }: DayInLifeProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const career = CAREERS.find(c => c.id === selected);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={selected ? () => setSelected(null) : onBack}
          className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
        >
          ← {selected ? 'Back to careers' : 'Home'}
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Day in the Life</h1>
      </div>

      <AnimatePresence mode="wait">
        {!selected ? (
          <motion.div
            key="picker"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
              Pick a career and see exactly what a typical day looks like
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CAREERS.map(c => (
                <motion.button
                  key={c.id}
                  onClick={() => setSelected(c.id)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 hover:border-violet-400 rounded-2xl p-4 text-center transition-all cursor-pointer"
                >
                  <div className="text-4xl mb-2">{c.emoji}</div>
                  <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-tight">{c.name}</div>
                  <div className="text-xs text-green-600 dark:text-green-400 mt-1">{c.salary}</div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : career && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6 mb-6">
              <div className="flex items-center gap-3">
                <span className="text-5xl">{career.emoji}</span>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{career.name}</h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{career.tagline}</p>
                  <span className="text-green-600 dark:text-green-400 font-semibold text-sm">💰 {career.salary}</span>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />

              <div className="space-y-4">
                {career.timeline.map((entry, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="relative flex gap-4"
                  >
                    {/* Dot */}
                    <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center text-xl">
                      {entry.emoji}
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-3 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/30 px-2 py-0.5 rounded-full">
                          {entry.time}
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white text-sm">{entry.title}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{entry.detail}</p>
                      {entry.fact && (
                        <div className="mt-2 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-xs rounded-lg px-2 py-1">
                          🤔 <strong>Did you know?</strong> {entry.fact}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
