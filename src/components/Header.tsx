interface HeaderProps {
  dark: boolean;
  onToggleDark: () => void;
  onHome: () => void;
  shortlistCount: number;
  onShortlist: () => void;
}

export default function Header({ dark, onToggleDark, onHome, shortlistCount, onShortlist }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <button
          onClick={onHome}
          className="flex items-center gap-2 font-bold text-lg text-gray-900 dark:text-white hover:opacity-80 transition-opacity"
        >
          <span className="text-2xl">🚀</span>
          <span>Career Quest</span>
        </button>

        <div className="flex items-center gap-2">
          {shortlistCount > 0 && (
            <button
              onClick={onShortlist}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-sm font-medium hover:bg-purple-200 dark:hover:bg-purple-900/60 transition-colors"
            >
              <span>❤️</span>
              <span>{shortlistCount} saved</span>
            </button>
          )}

          <button
            onClick={onToggleDark}
            aria-label="Toggle dark mode"
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-lg"
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
}
