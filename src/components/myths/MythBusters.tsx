import { useState } from 'react';
import { motion } from 'framer-motion';
import { MYTHS } from '../../data/myths';

interface MythBustersProps {
  onBack: () => void;
}

export default function MythBusters({ onBack }: MythBustersProps) {
  const [flipped, setFlipped] = useState<Set<string>>(new Set());

  function flip(id: string) {
    setFlipped(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const flippedCount = flipped.size;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          ← Home
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🃏 Myth Busters</h1>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-2 text-center">
        Tap a card to reveal the truth about vocational routes
      </p>
      {flippedCount > 0 && (
        <p className="text-center text-sm text-violet-600 dark:text-violet-400 mb-6 font-medium">
          {flippedCount}/{MYTHS.length} myths busted 💪
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {MYTHS.map(myth => {
          const isFlipped = flipped.has(myth.id);
          return (
            <button
              key={myth.id}
              onClick={() => flip(myth.id)}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-2xl"
              style={{ perspective: '1000px' }}
              aria-label={isFlipped ? 'Show myth' : 'Reveal truth'}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                style={{ transformStyle: 'preserve-3d', position: 'relative', minHeight: 180 }}
              >
                {/* Front — myth */}
                <div
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  className="absolute inset-0 bg-rose-50 dark:bg-rose-900/20 border-2 border-rose-200 dark:border-rose-800 rounded-2xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{myth.emoji}</span>
                      <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                        Myth
                      </span>
                    </div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm leading-relaxed">
                      "{myth.myth}"
                    </p>
                  </div>
                  <div className="text-xs text-rose-500 dark:text-rose-400 mt-3 flex items-center gap-1">
                    <span>👆</span> Tap to bust this myth
                  </div>
                </div>

                {/* Back — truth */}
                <div
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  className="absolute inset-0 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-2xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">✅</span>
                      <span className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-wider">
                        The Truth
                      </span>
                    </div>
                    <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                      {myth.truth}
                    </p>
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-600 mt-2">
                    Source: {myth.source}
                  </div>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
