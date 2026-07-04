export type Category =
  | 'trades'
  | 'agriculture'
  | 'digital'
  | 'care'
  | 'creative'
  | 'sport'
  | 'hospitality';

export const CATEGORY_LABELS: Record<Category, string> = {
  trades: 'Trades & Engineering',
  agriculture: 'Agriculture & Nature',
  digital: 'Digital & Business',
  care: 'Care & Health',
  creative: 'Creative & Beauty',
  sport: 'Sport & Active',
  hospitality: 'Hospitality & Food',
};

export const CATEGORY_EMOJIS: Record<Category, string> = {
  trades: '⚡',
  agriculture: '🌱',
  digital: '💻',
  care: '❤️',
  creative: '✂️',
  sport: '🏅',
  hospitality: '🍽️',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  trades: 'bg-amber-500',
  agriculture: 'bg-green-500',
  digital: 'bg-blue-500',
  care: 'bg-rose-500',
  creative: 'bg-purple-500',
  sport: 'bg-cyan-500',
  hospitality: 'bg-orange-500',
};

export const CATEGORY_GRADIENTS: Record<Category, string> = {
  trades: 'from-amber-400 to-orange-500',
  agriculture: 'from-green-400 to-emerald-600',
  digital: 'from-blue-400 to-indigo-600',
  care: 'from-rose-400 to-pink-600',
  creative: 'from-purple-400 to-violet-600',
  sport: 'from-cyan-400 to-teal-600',
  hospitality: 'from-orange-400 to-amber-600',
};

export interface QuizOption {
  emoji: string;
  label: string;
  weights: Partial<Record<Category, number>>;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What would you rather do on a Saturday?",
    options: [
      { emoji: '🔧', label: 'Fix something broken', weights: { trades: 3, digital: 1 } },
      { emoji: '🌱', label: 'Grow things outdoors', weights: { agriculture: 3, sport: 1 } },
      { emoji: '💻', label: 'Build something digital', weights: { digital: 3, trades: 1 } },
      { emoji: '💅', label: 'Style someone', weights: { creative: 3, care: 1 } },
    ],
  },
  {
    id: 2,
    question: "What's your dream workplace?",
    options: [
      { emoji: '🏗️', label: 'Building site / workshop', weights: { trades: 3, agriculture: 1 } },
      { emoji: '🐄', label: 'Farm or outdoors', weights: { agriculture: 3, sport: 1 } },
      { emoji: '🏥', label: 'Hospital or care home', weights: { care: 3, digital: 1 } },
      { emoji: '✂️', label: 'Salon or creative studio', weights: { creative: 3, care: 1 } },
    ],
  },
  {
    id: 3,
    question: "What's your superpower?",
    options: [
      { emoji: '⚡', label: 'Making things work', weights: { trades: 3, digital: 1 } },
      { emoji: '🤝', label: 'Helping people', weights: { care: 3, sport: 1 } },
      { emoji: '📐', label: 'Designing & building', weights: { trades: 2, digital: 2 } },
      { emoji: '🎨', label: 'Being creative', weights: { creative: 3, digital: 1 } },
    ],
  },
  {
    id: 4,
    question: "How do you prefer to learn?",
    options: [
      { emoji: '🛠️', label: 'Hands-on doing', weights: { trades: 2, agriculture: 2 } },
      { emoji: '👀', label: 'Watching & copying', weights: { creative: 2, care: 2 } },
      { emoji: '🎯', label: 'Mixing it up', weights: { sport: 2, digital: 2 } },
      { emoji: '📖', label: 'Reading & research', weights: { digital: 2, care: 2 } },
    ],
  },
  {
    id: 5,
    question: "What matters most to you in a job?",
    options: [
      { emoji: '💰', label: 'Good pay & progression', weights: { trades: 2, digital: 2 } },
      { emoji: '🌍', label: 'Variety & outdoors', weights: { agriculture: 2, sport: 2 } },
      { emoji: '❤️', label: 'Making a difference', weights: { care: 3, agriculture: 1 } },
      { emoji: '🚀', label: 'Tech & the future', weights: { digital: 3, trades: 1 } },
    ],
  },
];
