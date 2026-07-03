import { useState } from 'react';
import { motion } from 'framer-motion';
import WireCircuit from './WireCircuit';
import PlantOrWeed from './PlantOrWeed';
import ShadeMatch from './ShadeMatch';
import BlueprintBingo from './BlueprintBingo';

type GameId = 'wire' | 'plant' | 'shade' | 'blueprint';

interface GameHubProps {
  onBack: () => void;
}

const GAMES = [
  {
    id: 'wire' as GameId,
    emoji: '⚡',
    title: 'Wire a Circuit',
    career: 'Electrician',
    description: 'Connect the terminals before time runs out!',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 'plant' as GameId,
    emoji: '🌱',
    title: 'Plant or Weed?',
    career: 'Farmer / Horticulturist',
    description: 'Rapid-fire plant identification — how fast can you go?',
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    id: 'shade' as GameId,
    emoji: '💇',
    title: 'Shade Match',
    career: 'Hair Colourist',
    description: 'Mix the perfect hair colour to match the target shade',
    gradient: 'from-pink-400 to-rose-600',
  },
  {
    id: 'blueprint' as GameId,
    emoji: '📐',
    title: 'Blueprint Bingo',
    career: 'Carpenter / Builder',
    description: 'Read the blueprint and find the right measurements',
    gradient: 'from-blue-400 to-indigo-600',
  },
];

export default function GameHub({ onBack }: GameHubProps) {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);

  function handleBackFromGame() {
    setActiveGame(null);
  }

  if (activeGame === 'wire') return <WireCircuit onBack={handleBackFromGame} />;
  if (activeGame === 'plant') return <PlantOrWeed onBack={handleBackFromGame} />;
  if (activeGame === 'shade') return <ShadeMatch onBack={handleBackFromGame} />;
  if (activeGame === 'blueprint') return <BlueprintBingo onBack={handleBackFromGame} />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          ← Home
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🎮 Job Tasters</h1>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-8 text-center">
        Quick 20-second games — taste what different trades actually feel like to do
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        {GAMES.map((game, i) => (
          <motion.button
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setActiveGame(game.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`bg-gradient-to-br ${game.gradient} text-white rounded-2xl p-6 text-left shadow-md hover:shadow-xl transition-shadow cursor-pointer`}
          >
            <div className="text-4xl mb-3">{game.emoji}</div>
            <div className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">
              {game.career}
            </div>
            <h2 className="text-xl font-bold mb-1">{game.title}</h2>
            <p className="text-sm opacity-90">{game.description}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
