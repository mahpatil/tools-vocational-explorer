import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAREER_AREAS, AI_TYPE_META, type CareerArea } from '../../data/aiInCareer';

interface AiInCareerProps {
  onBack: () => void;
}

export default function AiInCareer({ onBack }: AiInCareerProps) {
  const [selected, setSelected] = useState<CareerArea | null>(null);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-4">
        <button
          onPointerDown={() => (selected ? setSelected(null) : onBack())}
          className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors touch-manipulation"
        >
          {selected ? '← All industries' : '← Home'}
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">🤖 AI in Your Career</h1>
      </div>

      <AnimatePresence mode="wait">
        {!selected ? (
          <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              AI is already in every sector — not just tech. Tap your industry to see three kinds of AI already shaping it.
            </p>

            {/* Legend */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-5">
              {(Object.entries(AI_TYPE_META) as [keyof typeof AI_TYPE_META, (typeof AI_TYPE_META)[keyof typeof AI_TYPE_META]][]).map(([, meta]) => (
                <div key={meta.label} className={`flex items-start gap-2 border rounded-xl px-3 py-2 text-xs ${meta.color}`}>
                  <span className="flex-shrink-0 mt-0.5">{meta.emoji}</span>
                  <div>
                    <div className="font-bold">{meta.label}</div>
                    <div className="opacity-80 leading-snug mt-0.5">{meta.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {CAREER_AREAS.map(area => (
                <motion.button
                  key={area.id}
                  onPointerDown={() => setSelected(area)}
                  whileTap={{ scale: 0.97 }}
                  className="text-left p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-violet-400 dark:hover:border-violet-600 bg-white dark:bg-gray-900 transition-all touch-manipulation"
                >
                  <div className="text-3xl mb-2">{area.emoji}</div>
                  <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-tight">{area.label}</div>
                  <div className="flex gap-1 mt-2">
                    {area.tools.map(t => (
                      <span key={t.type} className="text-xs">{AI_TYPE_META[t.type].emoji}</span>
                    ))}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key={selected.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-3xl">{selected.emoji}</span>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selected.label}</h2>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{selected.intro}</p>
            </div>

            <div className="space-y-4">
              {selected.tools.map((tool, i) => {
                const meta = AI_TYPE_META[tool.type];
                return (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{tool.emoji}</span>
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm">{tool.name}</h3>
                      </div>
                      <span className={`flex-shrink-0 text-xs font-semibold border px-2 py-0.5 rounded-full whitespace-nowrap ${meta.color}`}>
                        {meta.emoji} {meta.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                      {tool.what}
                    </p>
                    <div className="flex items-start gap-2 bg-amber-50 dark:bg-amber-900/20 rounded-xl px-3 py-2">
                      <span className="text-amber-500 font-bold text-xs mt-0.5 flex-shrink-0">🎯</span>
                      <p className="text-xs text-amber-800 dark:text-amber-200 leading-snug">
                        <span className="font-semibold">What this means: </span>{tool.means}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">Explore another industry</p>
              <div className="flex flex-wrap justify-center gap-2">
                {CAREER_AREAS.filter(a => a.id !== selected.id).map(area => (
                  <button
                    key={area.id}
                    onPointerDown={() => setSelected(area)}
                    className="text-sm px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 hover:border-violet-400 transition-colors touch-manipulation"
                  >
                    {area.emoji} {area.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
