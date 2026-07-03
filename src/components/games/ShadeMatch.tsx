import { useState } from 'react';
import { motion } from 'framer-motion';

interface ShadeMatchProps {
  onBack: () => void;
}

const CHALLENGES = [
  { name: 'Warm Caramel', target: { r: 210, g: 140, b: 70 } },
  { name: 'Ash Blonde', target: { r: 220, g: 200, b: 160 } },
  { name: 'Cherry Red', target: { r: 180, g: 30, b: 50 } },
];

function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
}

function colourDistance(a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }) {
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
}

const MAX_DIST = Math.sqrt(3 * 255 ** 2);

export default function ShadeMatch({ onBack }: ShadeMatchProps) {
  const [level, setLevel] = useState(0);
  const [mix, setMix] = useState({ r: 128, g: 128, b: 128 });
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores] = useState<number[]>([]);

  const challenge = CHALLENGES[level];
  const dist = colourDistance(mix, challenge.target);
  const accuracy = Math.round((1 - dist / MAX_DIST) * 100);

  function submit() {
    setSubmitted(true);
    setScores(prev => [...prev, accuracy]);
  }

  function next() {
    setSubmitted(false);
    setMix({ r: 128, g: 128, b: 128 });
    if (level + 1 >= CHALLENGES.length) setLevel(-1);
    else setLevel(l => l + 1);
  }

  const allDone = level === -1;

  if (allDone) {
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    return (
      <div className="max-w-lg mx-auto px-4 py-8 text-center">
        <div className="text-6xl mb-4">✂️</div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Average accuracy: {avg}%
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {avg >= 75
            ? "Excellent colour eye! Hair colourists need exactly this kind of precision."
            : "Colour mixing is a real art — it takes practice and training to master!"}
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => { setLevel(0); setScores([]); setMix({ r: 128, g: 128, b: 128 }); setSubmitted(false); }}
            className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-medium transition-colors">
            Try Again
          </button>
          <button onClick={onBack} className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors">
            More Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          ← Games
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">💇 Shade Match</h1>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-4 text-center">
        Mix the sliders to match the target shade: <strong>{challenge.name}</strong>
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center">
          <div className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Target</div>
          <div
            className="h-24 rounded-xl shadow-inner"
            style={{ backgroundColor: rgbToHex(challenge.target.r, challenge.target.g, challenge.target.b) }}
          />
        </div>
        <div className="text-center">
          <div className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Your Mix</div>
          <div
            className="h-24 rounded-xl shadow-inner transition-colors duration-150"
            style={{ backgroundColor: rgbToHex(mix.r, mix.g, mix.b) }}
          />
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {(['r', 'g', 'b'] as const).map((channel, i) => (
          <div key={channel}>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                {['🔴 Warm', '🟢 Cool', '🔵 Depth'][i]}
              </span>
              <span className="text-gray-500">{mix[channel]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={255}
              value={mix[channel]}
              onChange={e => setMix(prev => ({ ...prev, [channel]: Number(e.target.value) }))}
              disabled={submitted}
              className={`w-full ${['accent-red-500', 'accent-green-500', 'accent-blue-500'][i]}`}
            />
          </div>
        ))}
      </div>

      {!submitted ? (
        <button
          onClick={submit}
          className="w-full py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-semibold transition-colors"
        >
          Submit My Mix!
        </button>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="text-3xl mb-2">{accuracy >= 80 ? '🎉' : accuracy >= 60 ? '👍' : '🎨'}</div>
          <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            {accuracy}% match!
          </div>
          <p className="text-sm text-gray-500 mb-4">
            {accuracy >= 80 ? 'Nearly perfect — you have a natural eye for colour!' : 'Good effort! Colour mixing takes practice.'}
          </p>
          <button onClick={next} className="px-6 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-medium transition-colors">
            {level + 1 < CHALLENGES.length ? 'Next Shade →' : 'See Results'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
