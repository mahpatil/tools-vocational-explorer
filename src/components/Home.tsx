import { motion } from 'framer-motion';
import type { Screen } from '../App';

interface HomeProps {
  onNavigate: (screen: Screen) => void;
}

const EXPERIENCES = [
  {
    screen: 'quiz' as Screen,
    emoji: '🎯',
    title: 'Find Your Path',
    subtitle: 'Personality Quiz',
    description: '5 quick questions → discover which vocational areas suit you best',
    gradient: 'from-violet-500 to-purple-600',
    badge: 'Start here!',
  },
  {
    screen: 'dayinlife' as Screen,
    emoji: '🗓️',
    title: 'Day in the Life',
    subtitle: 'Career Simulator',
    description: 'See exactly what different vocational careers look like hour by hour',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    screen: 'calculator' as Screen,
    emoji: '💰',
    title: 'Earn While You Learn',
    subtitle: 'Salary Calculator',
    description: 'Compare apprenticeship earnings vs traditional routes — the numbers might surprise you',
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    screen: 'myths' as Screen,
    emoji: '🃏',
    title: 'Myth Busters',
    subtitle: 'Flip the Cards',
    description: 'Think you know the truth about vocational courses? Flip the cards and find out!',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    screen: 'games' as Screen,
    emoji: '🎮',
    title: 'Job Tasters',
    subtitle: 'Mini-Games',
    description: '4 quick games — taste what different trades actually feel like to do',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    screen: 'explorer' as Screen,
    emoji: '🔍',
    title: 'Course Explorer',
    subtitle: 'Browse All',
    description: 'Browse 25+ vocational courses by category, save your favourites',
    gradient: 'from-slate-500 to-gray-600',
  },
  {
    screen: 'providers' as Screen,
    emoji: '🏫',
    title: 'Local Colleges',
    subtitle: 'Provider Guide',
    description: 'Explore Farnborough Tech, Reading College, BCA and more',
    gradient: 'from-indigo-500 to-blue-600',
  },
  {
    screen: 'aicareer' as Screen,
    emoji: '🤖',
    title: 'AI in Your Career',
    subtitle: 'Future of Work',
    description: 'See exactly how AI is already being used in your chosen field — and what it means for you',
    gradient: 'from-violet-600 to-indigo-700',
    badge: 'New!',
  },
  {
    screen: 'skills' as Screen,
    emoji: '🌟',
    title: 'Future Skills Check',
    subtitle: 'Self-Assessment',
    description: 'Discover the transferable skills that will matter in every career — whatever the future holds',
    gradient: 'from-teal-500 to-cyan-600',
    badge: 'New!',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <div className="text-6xl mb-4">🚀</div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
          Career Quest
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Explore vocational careers, discover how AI is changing every workplace, and find the skills
          that will matter — <strong>whatever the future holds</strong>.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-gray-500 dark:text-gray-500">
          <span className="flex items-center gap-1">⚡ Electrical</span>
          <span>•</span>
          <span className="flex items-center gap-1">🌾 Agriculture</span>
          <span>•</span>
          <span className="flex items-center gap-1">🏥 Health</span>
          <span>•</span>
          <span className="flex items-center gap-1">💻 Digital</span>
          <span>•</span>
          <span className="flex items-center gap-1">🤖 AI</span>
          <span>•</span>
          <span className="flex items-center gap-1">🌟 Skills</span>
        </div>
      </motion.div>

      {/* Experience cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {EXPERIENCES.map(exp => (
          <motion.button
            key={exp.screen}
            variants={item}
            onClick={() => onNavigate(exp.screen)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative text-left rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer"
          >
            <div className={`bg-gradient-to-br ${exp.gradient} p-6 h-full text-white`}>
              {exp.badge && (
                <span className="absolute top-3 right-3 bg-white/20 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                  {exp.badge}
                </span>
              )}
              <div className="text-4xl mb-3">{exp.emoji}</div>
              <div className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">
                {exp.subtitle}
              </div>
              <h2 className="text-xl font-bold mb-2">{exp.title}</h2>
              <p className="text-sm opacity-90 leading-relaxed">{exp.description}</p>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Survey stat */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 text-center text-sm text-gray-500 dark:text-gray-600"
      >
        Based on survey responses from 454 students at this workshop
      </motion.div>
    </div>
  );
}
