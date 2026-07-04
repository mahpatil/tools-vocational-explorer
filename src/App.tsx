import { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useShortlist } from './hooks/useShortlist';
import type { Category } from './data/quiz';
import Header from './components/Header';
import Home from './components/Home';
import Quiz from './components/quiz/Quiz';
import QuizResult from './components/quiz/QuizResult';
import CourseExplorer from './components/explorer/CourseExplorer';
import DayInLife from './components/dayinlife/DayInLife';
import EarnCalculator from './components/calculator/EarnCalculator';
import MythBusters from './components/myths/MythBusters';
import GameHub from './components/games/GameHub';
import ProviderCards from './components/providers/ProviderCards';
import AiInCareer from './components/ai/AiInCareer';
import FutureSkills from './components/skills/FutureSkills';
import Shortlist from './components/Shortlist';

export type Screen =
  | 'home'
  | 'quiz'
  | 'quiz-result'
  | 'explorer'
  | 'dayinlife'
  | 'calculator'
  | 'myths'
  | 'games'
  | 'providers'
  | 'aicareer'
  | 'skills';

export default function App() {
  const { dark, toggle } = useTheme();
  const shortlist = useShortlist();
  const [screen, setScreen] = useState<Screen>('home');
  const [quizScores, setQuizScores] = useState<Record<Category, number>>({
    trades: 0, agriculture: 0, digital: 0, care: 0, creative: 0, sport: 0, hospitality: 0,
  });
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [explorerFrom, setExplorerFrom] = useState<Screen>('home');

  function handleQuizComplete(scores: Record<Category, number>) {
    setQuizScores(scores);
    setScreen('quiz-result');
  }

  function openExplorer(from: Screen) {
    setExplorerFrom(from);
    setScreen('explorer');
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Header
        dark={dark}
        onToggleDark={toggle}
        onHome={() => setScreen('home')}
        shortlistCount={shortlist.count}
        onShortlist={() => setShortlistOpen(true)}
      />

      <main>
        {screen === 'home' && (
          <Home onNavigate={s => s === 'explorer' ? openExplorer('home') : setScreen(s)} />
        )}
        {screen === 'quiz' && <Quiz onComplete={handleQuizComplete} onBack={() => setScreen('home')} />}
        {screen === 'quiz-result' && (
          <QuizResult
            scores={quizScores}
            shortlistIds={shortlist.ids}
            onToggleShortlist={shortlist.toggle}
            onExplore={() => openExplorer('quiz-result')}
            onBack={() => setScreen('home')}
          />
        )}
        {screen === 'explorer' && (
          <CourseExplorer
            shortlistIds={shortlist.ids}
            onToggleShortlist={shortlist.toggle}
            onBack={() => setScreen(explorerFrom)}
            backLabel={explorerFrom === 'quiz-result' ? 'Quiz Results' : 'Home'}
          />
        )}
        {screen === 'dayinlife' && <DayInLife onBack={() => setScreen('home')} />}
        {screen === 'calculator' && <EarnCalculator onBack={() => setScreen('home')} />}
        {screen === 'myths' && <MythBusters onBack={() => setScreen('home')} />}
        {screen === 'games' && <GameHub onBack={() => setScreen('home')} />}
        {screen === 'providers' && <ProviderCards onBack={() => setScreen('home')} />}
        {screen === 'aicareer' && <AiInCareer onBack={() => setScreen('home')} />}
        {screen === 'skills' && <FutureSkills onBack={() => setScreen('home')} />}
      </main>

      {shortlistOpen && (
        <Shortlist
          ids={shortlist.ids}
          onToggle={shortlist.toggle}
          onClose={() => setShortlistOpen(false)}
        />
      )}
    </div>
  );
}
