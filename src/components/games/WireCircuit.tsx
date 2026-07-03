import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WireCircuitProps { onBack: () => void; }

function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }

interface Wire { id: string; label: string; color: string; }
interface Terminal { id: string; label: string; sub: string; }
interface FaultOption { id: string; lines: string[]; dangerous: boolean; }

interface MatchRoundDef {
  type: 'match'; title: string; emoji: string; scenario: string; time: number;
  wires: Wire[]; terminals: Terminal[]; colLabel: [string, string]; fact: string;
}
interface FaultRoundDef {
  type: 'fault'; title: string; emoji: string; scenario: string; time: number;
  question: string; options: FaultOption[]; fact: string;
}
type RoundDef = MatchRoundDef | FaultRoundDef;

const ROUNDS: RoundDef[] = [
  {
    type: 'match', title: 'Wire a 3-Pin Plug', emoji: '🔌',
    scenario: 'Match each wire colour to its correct terminal (BS 1363 standard)',
    time: 25, colLabel: ['Wires', 'Terminals'],
    wires: [
      { id: 'brown',   label: 'Brown',         color: '#92400e' },
      { id: 'blue',    label: 'Blue',           color: '#1d4ed8' },
      { id: 'gyellow', label: 'Green & Yellow', color: '#15803d' },
    ],
    terminals: [
      { id: 'brown',   label: 'L',  sub: 'Live · right pin'   },
      { id: 'blue',    label: 'N',  sub: 'Neutral · left pin' },
      { id: 'gyellow', label: 'E',  sub: 'Earth · top pin'    },
    ],
    fact: 'Brown replaced Red in 2004 when the UK harmonised with EU wiring colour standards.',
  },
  {
    type: 'match', title: 'Fuse Ratings', emoji: '⚡',
    scenario: 'Consumer unit — match each circuit to the correct fuse rating',
    time: 28, colLabel: ['Circuits', 'Fuses'],
    wires: [
      { id: 'lighting', label: '💡 Lighting',     color: '#b45309' },
      { id: 'sockets',  label: '🔌 Ring sockets', color: '#6d28d9' },
      { id: 'cooker',   label: '🍳 Cooker',        color: '#b91c1c' },
      { id: 'shower',   label: '🚿 Shower',         color: '#1d4ed8' },
    ],
    terminals: [
      { id: 'lighting', label: '6A',  sub: 'Lighting circuit' },
      { id: 'sockets',  label: '32A', sub: 'Ring main'        },
      { id: 'cooker',   label: '45A', sub: 'Cooker circuit'   },
      { id: 'shower',   label: '40A', sub: 'Shower circuit'   },
    ],
    fact: 'Showers need a dedicated 40A circuit — connecting one to a 13A socket would trip the board instantly.',
  },
  {
    type: 'fault', title: 'Spot the Fault', emoji: '🔍',
    scenario: 'An apprentice wired four plugs. One is dangerous — tap it.',
    time: 20,
    question: 'Which wiring makes the metal casing LIVE?',
    options: [
      { id: 'a', lines: ['Brown → L', 'Blue → N', 'G/Y → E'],  dangerous: false },
      { id: 'b', lines: ['Brown → E', 'Blue → N', 'G/Y → L'],  dangerous: true  },
      { id: 'c', lines: ['Brown → L', 'Blue → N', 'G/Y → N'],  dangerous: false },
      { id: 'd', lines: ['Brown → N', 'Blue → L', 'G/Y → E'],  dangerous: false },
    ],
    fact: 'Brown (Live) in the Earth terminal sends current through the casing — touching the plug delivers a shock.',
  },
];

type Phase = 'playing' | 'between' | 'done';

export default function WireCircuit({ onBack }: WireCircuitProps) {
  const [currentRound, setCurrentRound] = useState(0);
  const [phase, setPhase] = useState<Phase>('playing');
  const [scores, setScores] = useState<boolean[]>([]);

  const [connected, setConnected] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [wrongPair, setWrongPair] = useState<{ wire: string; terminal: string } | null>(null);
  const wrongRef = useRef(false);
  const [terminalOrder, setTerminalOrder] = useState<Terminal[]>(() =>
    shuffle((ROUNDS[0] as MatchRoundDef).terminals)
  );

  const [faultPicked, setFaultPicked] = useState<string | null>(null);
  const [optionOrder, setOptionOrder] = useState<FaultOption[]>(() =>
    shuffle((ROUNDS[2] as FaultRoundDef).options)
  );

  const [timeLeft, setTimeLeft] = useState(ROUNDS[0].time);
  const [started, setStarted] = useState(false);
  const roundEndedRef = useRef(false);

  const round = ROUNDS[currentRound];

  const endRound = useCallback((passed: boolean) => {
    if (roundEndedRef.current) return;
    roundEndedRef.current = true;
    setScores(prev => [...prev, passed]);
    setPhase('between');
  }, []);

  useEffect(() => {
    if (!started || phase !== 'playing') return;
    if (timeLeft <= 0) { endRound(false); return; }
    const t = setTimeout(() => setTimeLeft(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [started, phase, timeLeft, endRound]);

  useEffect(() => {
    if (phase !== 'between') return;
    const t = setTimeout(() => {
      roundEndedRef.current = false;
      const next = currentRound + 1;
      if (next < ROUNDS.length) {
        setCurrentRound(next);
        setConnected([]);
        setSelected(null);
        setWrongPair(null);
        wrongRef.current = false;
        setFaultPicked(null);
        setTimeLeft(ROUNDS[next].time);
        const nr = ROUNDS[next];
        if (nr.type === 'match') setTerminalOrder(shuffle((nr as MatchRoundDef).terminals));
        if (nr.type === 'fault') setOptionOrder(shuffle((nr as FaultRoundDef).options));
        setStarted(false);
        setPhase('playing');
      } else {
        setPhase('done');
      }
    }, 3500);
    return () => clearTimeout(t);
  }, [phase, currentRound]);

  function resetGame() {
    roundEndedRef.current = false;
    setCurrentRound(0);
    setPhase('playing');
    setScores([]);
    setConnected([]);
    setSelected(null);
    setWrongPair(null);
    wrongRef.current = false;
    setFaultPicked(null);
    setTimeLeft(ROUNDS[0].time);
    setTerminalOrder(shuffle((ROUNDS[0] as MatchRoundDef).terminals));
    setOptionOrder(shuffle((ROUNDS[2] as FaultRoundDef).options));
    setStarted(false);
  }

  function selectWire(wireId: string) {
    if (!started) setStarted(true);
    if (phase !== 'playing' || wrongRef.current) return;
    setSelected(prev => prev === wireId ? null : wireId);
  }

  function connectToTerminal(terminalId: string) {
    if (!started) setStarted(true);
    if (phase !== 'playing' || wrongRef.current) return;
    if (connected.includes(terminalId) || !selected) return;

    if (selected === terminalId) {
      const newConn = [...connected, terminalId];
      setConnected(newConn);
      setSelected(null);
      if (newConn.length === (round as MatchRoundDef).wires.length) endRound(true);
    } else {
      wrongRef.current = true;
      setWrongPair({ wire: selected, terminal: terminalId });
      setTimeLeft(prev => Math.max(0, prev - 5));
      setTimeout(() => { setWrongPair(null); setSelected(null); wrongRef.current = false; }, 700);
    }
  }

  function pickFault(optionId: string) {
    if (!started) setStarted(true);
    if (phase !== 'playing' || faultPicked) return;
    setFaultPicked(optionId);
    const opt = (round as FaultRoundDef).options.find(o => o.id === optionId);
    endRound(opt?.dangerous ?? false);
  }

  // ── Done screen ──────────────────────────────────────────────
  if (phase === 'done') {
    const passed = scores.filter(Boolean).length;
    return (
      <div className="max-w-lg mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="text-6xl mb-4">{passed === 3 ? '🎉' : passed >= 2 ? '⚡' : '😅'}</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {passed === 3
              ? "Perfect — you'd make a great Electrician!"
              : passed >= 2
              ? 'Strong work — nearly there!'
              : 'Electricians train for years — keep going!'}
          </h2>
          <div className="mt-4 space-y-2 text-left max-w-xs mx-auto">
            {ROUNDS.map((r, i) => (
              <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${scores[i] ? 'border-green-300 bg-green-50 dark:bg-green-900/20' : 'border-red-200 bg-red-50 dark:bg-red-900/20'}`}>
                <span>{scores[i] ? '✅' : '❌'}</span>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{r.emoji} {r.title}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">{passed}/3 rounds complete</p>
          <div className="flex gap-3 justify-center mt-6">
            <button onPointerDown={resetGame} className="px-5 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium transition-colors touch-manipulation">
              Try Again
            </button>
            <button onPointerDown={onBack} className="px-5 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors touch-manipulation">
              ← Games
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Between-rounds screen ────────────────────────────────────
  if (phase === 'between') {
    const passed = scores[scores.length - 1];
    const nextRound = currentRound < ROUNDS.length - 1 ? ROUNDS[currentRound + 1] : null;
    return (
      <div className="max-w-lg mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="text-5xl mb-3">{passed ? '✅' : '⏰'}</div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Round {currentRound + 1}: {passed ? 'Complete!' : "Time's up!"}
          </h2>
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mt-4 text-left">
            <p className="text-sm text-amber-800 dark:text-amber-200">🧠 {round.fact}</p>
          </div>
          {nextRound ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              Next: <strong className="text-gray-700 dark:text-gray-200">{nextRound.emoji} {nextRound.title}</strong> — starting shortly…
            </p>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">Results coming up…</p>
          )}
        </motion.div>
      </div>
    );
  }

  // ── Playing screen ───────────────────────────────────────────
  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-2">
        <button onPointerDown={onBack} className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors touch-manipulation">
          ← Games
        </button>
        <h1 className="text-lg font-bold text-gray-900 dark:text-white flex-1">{round.emoji} {round.title}</h1>
        <span className="text-xs text-gray-400 font-semibold bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
          {currentRound + 1}/3
        </span>
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{round.scenario}</p>

      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${timeLeft > 8 ? 'bg-violet-500' : 'bg-red-500'}`}
            animate={{ width: `${(timeLeft / round.time) * 100}%` }}
            transition={{ duration: 0.9, ease: 'linear' }}
          />
        </div>
        <span className={`text-sm font-bold tabular-nums w-8 text-right ${timeLeft <= 8 ? 'text-red-500' : 'text-gray-600 dark:text-gray-300'}`}>
          {timeLeft}s
        </span>
      </div>

      {wrongPair && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-red-500 text-xs font-semibold mb-2">
          ✗ Wrong match — −5 seconds
        </motion.p>
      )}

      {/* Match round */}
      {round.type === 'match' && (() => {
        const r = round as MatchRoundDef;
        return (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{r.colLabel[0]}</p>
                {r.wires.map(w => {
                  const isCon = connected.includes(w.id);
                  const isSel = selected === w.id;
                  const isWrg = wrongPair?.wire === w.id;
                  return (
                    <motion.button key={w.id}
                      onPointerDown={() => !isCon && selectWire(w.id)}
                      animate={isWrg ? { x: [-4, 4, -4, 4, 0] } : {}}
                      transition={{ duration: 0.3 }}
                      className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 text-xs font-medium touch-manipulation select-none transition-all ${
                        isCon  ? 'border-green-300 bg-green-50 dark:bg-green-900/20 text-green-700 cursor-default' :
                        isWrg  ? 'border-red-400 bg-red-50 dark:bg-red-900/20 text-red-600' :
                        isSel  ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300' :
                                 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 cursor-pointer'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full flex-shrink-0 ring-1 ring-black/10" style={{ backgroundColor: w.color }} />
                      <span className="leading-snug">{w.label}</span>
                      {isCon && <span className="ml-auto text-green-500">✓</span>}
                      {isSel && !isCon && <span className="ml-auto text-violet-500 animate-pulse">→</span>}
                    </motion.button>
                  );
                })}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{r.colLabel[1]}</p>
                {terminalOrder.map(t => {
                  const isCon = connected.includes(t.id);
                  const isHl  = selected === t.id && !isCon;
                  const isWrg = wrongPair?.terminal === t.id;
                  return (
                    <motion.button key={t.id}
                      onPointerDown={() => connectToTerminal(t.id)}
                      animate={isWrg ? { x: [-4, 4, -4, 4, 0] } : {}}
                      transition={{ duration: 0.3 }}
                      className={`w-full flex items-center gap-2 px-2 py-2.5 rounded-xl border-2 cursor-pointer touch-manipulation select-none transition-all ${
                        isCon  ? 'border-green-300 bg-green-50 dark:bg-green-900/20' :
                        isWrg  ? 'border-red-400 bg-red-50 dark:bg-red-900/20' :
                        isHl   ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 animate-pulse' :
                                 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${
                        isCon ? 'bg-green-500' : isWrg ? 'bg-red-500' : 'bg-gray-500'
                      }`}>{t.label}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 leading-tight">{t.sub}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
            <p className="text-xs text-gray-400 text-center mt-3">
              {connected.length}/{r.wires.length} matched · wrong = −5s
            </p>
          </div>
        );
      })()}

      {/* Fault round */}
      {round.type === 'fault' && (() => {
        const r = round as FaultRoundDef;
        return (
          <div>
            <p className="font-semibold text-sm text-gray-800 dark:text-gray-200 mb-3">{r.question}</p>
            <div className="grid grid-cols-2 gap-2">
              {optionOrder.map(opt => {
                const picked = faultPicked === opt.id;
                return (
                  <motion.button key={opt.id}
                    onPointerDown={() => pickFault(opt.id)}
                    whileTap={{ scale: 0.97 }}
                    className={`text-left p-3 rounded-xl border-2 transition-all touch-manipulation select-none ${
                      picked
                        ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-400'
                    }`}
                  >
                    <div className="text-xs font-bold text-gray-400 mb-1.5">Plug {opt.id.toUpperCase()}</div>
                    {opt.lines.map((line, i) => (
                      <div key={i} className="text-xs font-mono text-gray-700 dark:text-gray-300 leading-relaxed">{line}</div>
                    ))}
                  </motion.button>
                );
              })}
            </div>
          </div>
        );
      })()}

      <AnimatePresence>
        {selected && round.type === 'match' && (
          <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="text-center text-xs mt-3 text-violet-600 dark:text-violet-400 font-medium">
            Now tap its terminal →
          </motion.p>
        )}
      </AnimatePresence>

      {!started && (
        <p className="text-center text-xs text-gray-400 mt-3">
          {round.type === 'match' ? 'Tap any wire to start the timer' : 'Tap a plug to start the timer'}
        </p>
      )}
    </div>
  );
}
