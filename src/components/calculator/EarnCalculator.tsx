import { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface EarnCalculatorProps {
  onBack: () => void;
}

const PATHS = [
  {
    id: 'apprenticeship',
    label: 'Apprenticeship',
    emoji: '⭐',
    color: '#22c55e',
    description: 'Earn from day one, no student debt',
    earnings: [13000, 18000, 22000, 26000, 30000],
    debt: 0,
  },
  {
    id: 'tlevel',
    label: 'T-Level → Job',
    emoji: '📋',
    color: '#3b82f6',
    description: '2 years T-Level, then employment',
    earnings: [0, 0, 19000, 23000, 27000],
    debt: 0,
  },
  {
    id: 'alevels-uni',
    label: 'A-Levels → University',
    emoji: '🎓',
    color: '#f59e0b',
    description: '2 A-level years + 3 year degree',
    earnings: [0, 0, 0, 0, 28000],
    debt: 53000,
  },
];

const YEARS = [1, 2, 3, 4, 5];

const chartData = YEARS.map((year, i) => ({
  year: `Year ${year}`,
  Apprenticeship: PATHS[0].earnings[i],
  'T-Level → Job': PATHS[1].earnings[i],
  'A-Levels → University': PATHS[2].earnings[i],
}));

const CUMULATIVE = YEARS.map((_, i) =>
  PATHS.map(p => p.earnings.slice(0, i + 1).reduce((a, b) => a + b, 0))
);

export default function EarnCalculator({ onBack }: EarnCalculatorProps) {
  const [selectedYear, setSelectedYear] = useState(4);

  const yearIndex = selectedYear - 1;
  const totals = PATHS.map((p, pi) => ({
    ...p,
    cumulative: CUMULATIVE[yearIndex][pi],
    currentEarnings: p.earnings[yearIndex],
  }));

  const apprenticeAdvantage = totals[0].cumulative - totals[2].cumulative;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button onPointerDown={onBack} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors touch-manipulation">
          ← Home
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">💰 Earn While You Learn</h1>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-8 text-center">
        See how much you'd earn (and owe) over 5 years depending on the path you choose
      </p>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-4 mb-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">Annual earnings by path</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => v === 0 ? '£0' : `£${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v) => [`£${Number(v).toLocaleString()}`, '']} />
            <Legend />
            <Line type="monotone" dataKey="Apprenticeship" stroke="#22c55e" strokeWidth={3} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="T-Level → Job" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
            <Line type="monotone" dataKey="A-Levels → University" stroke="#f59e0b" strokeWidth={2} strokeDasharray="8 3" dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Year selector */}
      <div className="mb-6">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
          Compare at: Year {selectedYear}
        </label>
        <input
          type="range"
          min={1}
          max={5}
          value={selectedYear}
          onChange={e => setSelectedYear(Number(e.target.value))}
          className="w-full accent-violet-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          {YEARS.map(y => <span key={y}>Year {y}</span>)}
        </div>
      </div>

      {/* Comparison cards */}
      <div className="grid sm:grid-cols-3 gap-3 mb-6">
        {totals.map(path => (
          <motion.div
            key={path.id}
            layout
            className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4"
          >
            <div className="text-2xl mb-1">{path.emoji}</div>
            <div className="font-semibold text-sm text-gray-900 dark:text-white mb-2">{path.label}</div>
            <div className="text-2xl font-bold" style={{ color: path.color }}>
              £{path.cumulative.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500">earned by Year {selectedYear}</div>
            {path.debt > 0 && (
              <div className="mt-2 text-xs text-rose-500 font-medium">
                + £{path.debt.toLocaleString()} debt
              </div>
            )}
            {path.debt === 0 && (
              <div className="mt-2 text-xs text-green-600 font-medium">✓ Zero debt</div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Callout */}
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl p-4 text-center">
        <div className="text-2xl mb-1">💡</div>
        <p className="font-bold text-green-800 dark:text-green-300">
          {apprenticeAdvantage >= 0
            ? `Apprentices earn £${Math.abs(apprenticeAdvantage).toLocaleString()} more than uni students by Year ${selectedYear} — and owe £0.`
            : `University grads start to catch up in earnings by Year ${selectedYear} — but carry £53k+ debt.`
          }
        </p>
        <p className="text-sm text-green-700 dark:text-green-400 mt-1">
          Figures are indicative ranges based on electrical/engineering/care sector data (2024).
        </p>
      </div>
    </div>
  );
}
