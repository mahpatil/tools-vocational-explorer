import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FutureSkillsProps {
  onBack: () => void;
}

const SKILLS = [
  {
    id: 'problem-solving',
    label: 'Problem Solving',
    emoji: '🧩',
    question: "Your phone won't connect to Wi-Fi. What do you do?",
    a: 'Try different things until I figure it out',
    b: 'Wait for someone else to sort it',
    strengthDesc: 'You tackle challenges head-on — every employer values this above almost anything else.',
    buildDesc: 'Try fixing small tech problems yourself first. You\'ll surprise yourself more often than not.',
    why: 'When AI agents make mistakes or LLMs hallucinate, humans with strong problem-solving skills are the ones who catch and fix it. That\'s not going away.',
  },
  {
    id: 'communication',
    label: 'Communication',
    emoji: '💬',
    question: "You need to explain something complicated to someone who's never seen it before.",
    a: "I break it down with examples they'd understand",
    b: 'I find it hard to put into words',
    strengthDesc: 'Explaining ideas clearly to different audiences is rarer than you think — you\'ve got it.',
    buildDesc: 'Practise explaining things to younger family members — it sharpens your own thinking too.',
    why: 'LLMs can write text, but humans who communicate intent clearly — to clients, teams, and AI tools — are the ones who get the best outcomes from both.',
  },
  {
    id: 'digital',
    label: 'Digital Literacy',
    emoji: '💻',
    question: "Your class gets a brand-new app you've never used before.",
    a: 'I explore and figure it out myself',
    b: 'I wait to be shown every step',
    strengthDesc: 'Self-teaching with new technology is one of the most valuable skills in any workplace.',
    buildDesc: 'Next time you get a new tool — try to resist asking for help for the first 10 minutes.',
    why: 'Using ChatGPT, Claude and AI coding tools effectively is itself a skill. New AI tools appear monthly — comfort with learning them quickly is now a baseline employer expectation.',
  },
  {
    id: 'adaptability',
    label: 'Adaptability',
    emoji: '🔄',
    question: 'The plan changes completely at the last minute.',
    a: 'I adjust and find a new approach',
    b: "I feel frustrated when things don't go to plan",
    strengthDesc: "You can pivot — the World Economic Forum's #1 skill for 2030.",
    buildDesc: "Try saying 'OK, what can I do with what I have now?' — it reframes everything.",
    why: 'New LLM tools and AI agents appear every month. The question isn\'t mastering today\'s AI — it\'s being able to learn next month\'s. That requires adaptability more than any specific knowledge.',
  },
  {
    id: 'creativity',
    label: 'Creative Thinking',
    emoji: '💡',
    question: "You're completely stuck on a difficult task.",
    a: 'I try a totally different approach',
    b: "I keep doing the same thing, hoping it'll work",
    strengthDesc: 'Thinking differently is what humans do that AI genuinely can\'t replicate.',
    buildDesc: "When stuck, ask: 'What's the opposite of what I've been trying?' — it often unlocks things.",
    why: 'LLMs generate lots of options but lack taste and originality. Humans who can evaluate AI output, find the unexpected angle, and know when something is actually good — that\'s irreplaceable.',
  },
  {
    id: 'collaboration',
    label: 'Collaboration',
    emoji: '🤝',
    question: 'In a group project, someone strongly disagrees with your idea.',
    a: 'I listen — their view might actually improve things',
    b: 'I tend to stick to my original plan',
    strengthDesc: 'Building consensus across different views is something AI can\'t do — and managers can\'t live without.',
    buildDesc: "Next group project, try asking 'what would make your version work?' before deciding.",
    why: 'AI agents can coordinate tasks, but they can\'t build trust, navigate disagreement, or inspire people to work together. That\'s still entirely human territory — and it\'s what makes teams more than the sum of their tools.',
  },
];

type Phase = 'quiz' | 'result';

export default function FutureSkills({ onBack }: FutureSkillsProps) {
  const [phase, setPhase] = useState<Phase>('quiz');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);

  function pick(chooseA: boolean) {
    const newAnswers = [...answers, chooseA];
    setAnswers(newAnswers);
    if (currentQ < SKILLS.length - 1) {
      setCurrentQ(q => q + 1);
    } else {
      setPhase('result');
    }
  }

  function reset() {
    setPhase('quiz');
    setCurrentQ(0);
    setAnswers([]);
  }

  const skill = SKILLS[currentQ];
  const strengths = SKILLS.filter((_, i) => answers[i] === true);
  const building  = SKILLS.filter((_, i) => answers[i] === false);

  if (phase === 'result') {
    return (
      <div className="max-w-lg mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-4">
          <button onPointerDown={onBack} className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors touch-manipulation">
            ← Home
          </button>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">🌟 Your Skills Snapshot</h1>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          {strengths.length > 0 && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-green-700 dark:text-green-400 uppercase tracking-wider mb-3">
                ✅ Your strengths ({strengths.length})
              </h2>
              <div className="space-y-2">
                {strengths.map(s => (
                  <div key={s.id} className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{s.emoji}</span>
                      <span className="font-semibold text-sm text-gray-900 dark:text-white">{s.label}</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-snug mb-1">{s.strengthDesc}</p>
                    <p className="text-xs text-violet-600 dark:text-violet-400 italic leading-snug">🔮 {s.why}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {building.length > 0 && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-3">
                🌱 Worth building ({building.length})
              </h2>
              <div className="space-y-2">
                {building.map(s => (
                  <div key={s.id} className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{s.emoji}</span>
                      <span className="font-semibold text-sm text-gray-900 dark:text-white">{s.label}</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-snug mb-1">{s.buildDesc}</p>
                    <p className="text-xs text-violet-600 dark:text-violet-400 italic leading-snug">🔮 {s.why}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-5 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              All of these skills can be learned and grown — and employers rate them alongside your technical qualifications.
              <strong className="text-gray-800 dark:text-gray-200"> The jobs of 2035 don't have names yet. These skills are your passport.</strong>
            </p>
          </div>

          <div className="flex gap-3 justify-center">
            <button onPointerDown={reset} className="px-5 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium transition-colors touch-manipulation">
              Try Again
            </button>
            <button onPointerDown={onBack} className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors touch-manipulation">
              ← Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-4">
        <button onPointerDown={onBack} className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors touch-manipulation">
          ← Home
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">🌟 Future Skills Check</h1>
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
        6 quick scenarios — tap the one that sounds most like you
      </p>

      {/* Progress */}
      <div className="flex gap-1.5 mb-6">
        {SKILLS.map((_, i) => (
          <div key={i} className={`flex-1 h-1.5 rounded-full transition-colors ${i < currentQ ? 'bg-violet-500' : i === currentQ ? 'bg-violet-300' : 'bg-gray-200 dark:bg-gray-700'}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{skill.emoji}</span>
              <span className="text-xs font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider">{skill.label}</span>
              <span className="ml-auto text-xs text-gray-400">{currentQ + 1}/6</span>
            </div>
            <p className="text-base font-medium text-gray-800 dark:text-gray-200 leading-snug">
              {skill.question}
            </p>
          </div>

          <div className="space-y-3">
            <button
              onPointerDown={() => pick(true)}
              className="w-full text-left p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-green-400 dark:hover:border-green-600 bg-white dark:bg-gray-900 transition-all touch-manipulation"
            >
              <span className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-wider block mb-1">That's me</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">{skill.a}</span>
            </button>
            <button
              onPointerDown={() => pick(false)}
              className="w-full text-left p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-amber-400 dark:hover:border-amber-600 bg-white dark:bg-gray-900 transition-all touch-manipulation"
            >
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block mb-1">More like me</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">{skill.b}</span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
