import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROVIDERS } from '../../data/providers';

interface ProviderCardsProps {
  onBack: () => void;
}

export default function ProviderCards({ onBack }: ProviderCardsProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          ← Home
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🏫 Local Colleges & Providers</h1>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-3 mb-6 text-sm text-amber-800 dark:text-amber-300">
        📊 <strong>From the survey:</strong> Over 37 students said "Subjects being offered" is their top factor.
        22 students are considering apprenticeships. These providers cover all the top interests.
      </div>

      <div className="space-y-3">
        {PROVIDERS.map(provider => (
          <div
            key={provider.id}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm"
          >
            <button
              className="w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              onClick={() => setExpanded(prev => prev === provider.id ? null : provider.id)}
            >
              <span className="text-3xl flex-shrink-0">{provider.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">{provider.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-0.5">
                  <span>📍 {provider.location}</span>
                  {provider.studentCount && <span>• 👥 {provider.studentCount}</span>}
                </div>
              </div>
              <span className="text-gray-400 flex-shrink-0">{expanded === provider.id ? '▲' : '▼'}</span>
            </button>

            <AnimatePresence>
              {expanded === provider.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 pt-0 border-t border-gray-100 dark:border-gray-800">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 mt-3">{provider.description}</p>

                    <div className="mb-3">
                      <h4 className="text-xs font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">Key highlights</h4>
                      <ul className="space-y-1">
                        {provider.highlights.map((h, i) => (
                          <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex gap-2">
                            <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-xs font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">Course areas</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {provider.courseAreas.map(area => (
                          <span key={area} className="text-xs bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 px-2 py-0.5 rounded-full">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={provider.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm rounded-lg font-medium transition-colors"
                    >
                      Visit Website →
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
