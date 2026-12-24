import { useState, useMemo, useEffect, useRef } from 'react';

type Action =
  | 'init'
  | 'add'
  | 'check-ok'
  | 'update-best'
  | 'too-many'
  | 'shrink'
  | 'remove'
  | 'end';

interface Step {
  s: string;
  k: number;
  map: Record<string, number>;
  low: number;
  high: number;
  windowEnd: number;
  count: number;
  action: Action;
  description: string;
  highlightIdx?: number;
  removedIdx?: number;
  isFinal?: boolean;
  finalReturn?: number;
}

function generateSteps(inputStr: string, k: number): Step[] {
  const steps: Step[] = [];
  const s = inputStr;
  const n = s.length;

  if (k <= 0) {
    steps.push({
      s, k, map: {}, low: 0, high: 0, windowEnd: -1, count: 0,
      action: 'end', isFinal: true, finalReturn: -1,
      description: `k = ${k} is invalid (must be > 0). Return -1.`,
    });
    return steps;
  }

  if (n === 0) {
    steps.push({
      s, k, map: {}, low: 0, high: 0, windowEnd: -1, count: 0,
      action: 'end', isFinal: true, finalReturn: -1,
      description: `String is empty. Return -1.`,
    });
    return steps;
  }

  const map: Record<string, number> = {};
  let low = 0;
  let high = 0;
  let count = 0;
  let windowEnd = -1;

  steps.push({
    s, k, map: {}, low, high, windowEnd, count,
    action: 'init',
    description: `Initialize: low = 0, high = 0, map = {}, count = 0. Find longest substring with ≤ ${k} unique chars.`,
  });

  while (high < n) {
    const ch = s[high];
    map[ch] = (map[ch] || 0) + 1;
    windowEnd = high;
    const size = Object.keys(map).length;

    steps.push({
      s, k, map: { ...map }, low, high, windowEnd, count,
      action: 'add',
      highlightIdx: high,
      description: `Add s[${high}] = '${ch}'. Map size = ${size} (${Object.entries(map)
        .map(([c, cnt]) => `${c}:${cnt}`)
        .join(', ')}).`,
    });

    if (size <= k) {
      const windowLen = high - low + 1;
      const isBetter = windowLen > count;
      if (isBetter) count = windowLen;

      steps.push({
        s, k, map: { ...map }, low, high, windowEnd, count,
        action: isBetter ? 'update-best' : 'check-ok',
        description: isBetter
          ? `size (${size}) ≤ k (${k}). Window [${low}..${high}] = ${windowLen} chars — new best! count = ${count}. high++ → ${high + 1}.`
          : `size (${size}) ≤ k (${k}). Window [${low}..${high}] = ${windowLen} chars — not better than ${count}. high++ → ${high + 1}.`,
      });

      high++;
    } else {
      steps.push({
        s, k, map: { ...map }, low, high, windowEnd, count,
        action: 'too-many',
        description: `size (${size}) > k (${k}). Shrink from left until size ≤ k.`,
      });

      while (Object.keys(map).length > k) {
        const oldLow = low;
        const leftChar = s[low];
        const prevCount = map[leftChar];
        map[leftChar]--;

        if (map[leftChar] === 0) {
          delete map[leftChar];
          low++;
          high++;
          windowEnd = high - 1;
          steps.push({
            s, k, map: { ...map }, low, high, windowEnd, count,
            action: 'remove',
            removedIdx: oldLow,
            description: `Shrink: s[${oldLow}] = '${leftChar}' count ${prevCount} → 0, removed from map. Per pseudocode: low++ (→ ${low}) AND high++ (→ ${high}). Map size = ${Object.keys(map).length}.`,
          });
        } else {
          low++;
          steps.push({
            s, k, map: { ...map }, low, high, windowEnd, count,
            action: 'shrink',
            removedIdx: oldLow,
            description: `Shrink: s[${oldLow}] = '${leftChar}' count ${prevCount} → ${map[leftChar]}. Not removed (still in window). low++ → ${low}.`,
          });
        }
      }
    }
  }

  const finalSize = Object.keys(map).length;
  const finalReturn = finalSize === k ? count : -1;
  windowEnd = high - 1;

  steps.push({
    s, k, map: { ...map }, low, high, windowEnd, count,
    action: 'end',
    isFinal: true,
    finalReturn,
    description:
      finalSize === k
        ? `Done! Final map size (${finalSize}) == k (${k}) → return count = ${count}.`
        : `Done! Final map size (${finalSize}) != k (${k}) → return -1 (per pseudocode).`,
  });

  return steps;
}

const actionColors: Record<Action, string> = {
  init: 'bg-blue-500',
  add: 'bg-purple-500',
  'check-ok': 'bg-yellow-500',
  'update-best': 'bg-green-500',
  'too-many': 'bg-orange-500',
  shrink: 'bg-orange-600',
  remove: 'bg-red-600',
  end: 'bg-green-700',
};

export default function LongestSubstringKUniqueVisualizer() {
  const [inputStr, setInputStr] = useState('aabacbebebe');
  const [kInput, setKInput] = useState('3');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [delay, setDelay] = useState(1000);
  const timerRef = useRef<number | null>(null);

  const parsedK = useMemo(() => parseInt(kInput, 10), [kInput]);

  const steps = useMemo(() => {
    if (isNaN(parsedK)) return [];
    return generateSteps(inputStr, parsedK);
  }, [inputStr, parsedK]);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!isPlaying) return;
    if (currentStep >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      setCurrentStep((c) => Math.min(c + 1, steps.length - 1));
    }, delay);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentStep, steps.length, delay]);

  const step = steps[currentStep];
  const isLast = steps.length > 0 && currentStep === steps.length - 1;

  const handlePrev = () => setCurrentStep((c) => Math.max(0, c - 1));
  const handleNext = () =>
    setCurrentStep((c) => Math.min(steps.length - 1, c + 1));
  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleRandom = () => {
    const chars = 'abcde';
    const len = 8 + Math.floor(Math.random() * 5);
    let out = '';
    for (let i = 0; i < len; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    setInputStr(out);
    setKInput(String(2 + Math.floor(Math.random() * 3)));
  };

  const handleExample = () => {
    setInputStr('aabacbebebe');
    setKInput('3');
  };

  const handleSimple = () => {
    setInputStr('aaabbccd');
    setKInput('2');
  };

  if (!step) {
    return (
      <div>
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-50">
              <label className="block text-sm text-gray-400 mb-1">
                String (lowercase letters recommended)
              </label>
              <input
                type="text"
                value={inputStr}
                onChange={(e) => setInputStr(e.target.value)}
                className="w-full bg-gray-700 rounded px-3 py-2 text-white font-mono"
              />
            </div>
            <div className="w-24">
              <label className="block text-sm text-gray-400 mb-1">k</label>
              <input
                type="number"
                value={kInput}
                onChange={(e) => setKInput(e.target.value)}
                className="w-full bg-gray-700 rounded px-3 py-2 text-white"
              />
            </div>
            <button
              onClick={handleRandom}
              className="bg-blue-600 hover:bg-blue-700 rounded px-4 py-2"
            >
              Random
            </button>
            <button
              onClick={handleExample}
              className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2"
            >
              Example
            </button>
            <button
              onClick={handleSimple}
              className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2"
            >
              Simple
            </button>
          </div>
        </div>
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          k valid number hona chahiye.
        </div>
      </div>
    );
  }

  const n = step.s.length;
  const size = Object.keys(step.map).length;
  const sizeOk = size <= step.k;

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-50">
            <label className="block text-sm text-gray-400 mb-1">
              String
            </label>
            <input
              type="text"
              value={inputStr}
              onChange={(e) => setInputStr(e.target.value)}
              className="w-full bg-gray-700 rounded px-3 py-2 text-white font-mono"
            />
          </div>
          <div className="w-24">
            <label className="block text-sm text-gray-400 mb-1">k</label>
            <input
              type="number"
              value={kInput}
              onChange={(e) => setKInput(e.target.value)}
              className="w-full bg-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <button
            onClick={handleRandom}
            className="bg-blue-600 hover:bg-blue-700 rounded px-4 py-2"
          >
            Random
          </button>
          <button
            onClick={handleExample}
            className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2"
          >
            Example
          </button>
          <button
            onClick={handleSimple}
            className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2"
          >
            Simple
          </button>
        </div>
      </div>

      {/* String Visualization */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold flex justify-between items-center flex-wrap gap-2">
          <span>String (sliding window with char frequencies)</span>
          {step.windowEnd >= step.low && step.windowEnd >= 0 && (
            <span className="text-blue-400 normal-case text-xs font-normal">
              Window: [{step.low}..{step.windowEnd}]
            </span>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {step.s.split('').map((ch, idx) => {
            const inWindow = idx >= step.low && idx <= step.windowEnd;
            const isJustAdded = step.highlightIdx === idx;
            const isRemoved = step.removedIdx === idx;

            let bg = 'bg-gray-700';
            let ring = '';

            if (isRemoved) {
              bg = 'bg-orange-600';
              ring = 'ring-2 ring-orange-400';
            } else if (isJustAdded) {
              bg = 'bg-green-500';
              ring = 'ring-2 ring-green-400';
            } else if (inWindow) {
              bg = 'bg-blue-600';
            }

            const displayChar = ch === ' ' ? '·' : ch;

            return (
              <div key={idx} className="flex flex-col items-center">
                <div className="h-5 text-xs font-bold mb-1 flex gap-1">
                  {idx === step.low && step.low < n && (
                    <span className="text-blue-400">low</span>
                  )}
                  {idx === step.high && step.high < n && (
                    <span className="text-red-400">high</span>
                  )}
                </div>
                <div
                  className={`w-12 h-12 rounded flex items-center justify-center font-bold text-lg font-mono transition-all duration-300 ${bg} ${ring}`}
                >
                  {displayChar}
                </div>
                <div className="text-xs text-gray-400 mt-1">{idx}</div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-6">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
            In window
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-green-500 inline-block" />
            Just added
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-orange-600 inline-block" />
            Removed / decremented
          </span>
        </div>
      </div>

      {/* Map display */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
          <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">
            Map (character → frequency)
          </div>
          <div className="text-lg">
            <span className="text-gray-400">size = </span>
            <span
              className={`font-bold ${
                sizeOk ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {size}
            </span>
            <span className="text-gray-500"> / </span>
            <span className="text-yellow-400 font-bold">k = {step.k}</span>
          </div>
        </div>
        {size === 0 ? (
          <div className="text-gray-500 text-sm italic">Map is empty</div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {Object.entries(step.map).map(([char, cnt]) => {
              const displayChar = char === ' ' ? '·' : char;
              return (
                <div
                  key={char}
                  className="flex items-center gap-2 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 transition-all"
                >
                  <span className="font-bold text-blue-400 text-lg font-mono">
                    {displayChar}
                  </span>
                  <span className="text-gray-500">:</span>
                  <span className="font-bold text-white text-lg">{cnt}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Stats Panel */}
      <div className="bg-linear-to-r from-blue-600/10 via-purple-600/10 to-green-600/10 border border-blue-500/30 rounded-lg p-4 mb-6">
        <div className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3 text-center">
          Current State
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              low
            </div>
            <div className="text-xl font-bold text-blue-400">{step.low}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              high
            </div>
            <div className="text-xl font-bold text-red-400">
              {step.high}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              size vs k
            </div>
            <div className="text-xl font-bold">
              <span className={sizeOk ? 'text-green-400' : 'text-red-400'}>
                {size}
              </span>
              <span className="text-gray-500"> / </span>
              <span className="text-yellow-400">{step.k}</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              count (best)
            </div>
            <div
              className={`text-xl font-bold text-green-400 transition-all ${
                step.action === 'update-best' ? 'scale-125' : ''
              }`}
            >
              {step.count}
            </div>
          </div>
        </div>
      </div>

      {/* Step Info */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <span
            className={`px-3 py-1 rounded text-sm font-bold text-white ${actionColors[step.action]}`}
          >
            {step.action}
          </span>
          <span className="text-sm text-gray-400">
            Step {currentStep + 1} / {steps.length}
          </span>
        </div>
        <p className="text-lg">{step.description}</p>
      </div>

      {/* Final Result Box */}
      {step.isFinal && step.finalReturn !== undefined && (
        <div
          className={`rounded-lg p-4 mb-6 border ${
            step.finalReturn >= 0
              ? 'bg-green-500/10 border-green-500/30'
              : 'bg-red-500/10 border-red-500/30'
          }`}
        >
          <h3
            className={`font-bold mb-2 ${
              step.finalReturn >= 0 ? 'text-green-400' : 'text-red-400'
            }`}
          >
            Final Result
          </h3>
          <div className="text-2xl font-bold">
            return{' '}
            <span
              className={
                step.finalReturn >= 0
                  ? 'text-green-400'
                  : 'text-red-400'
              }
            >
              {step.finalReturn}
            </span>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="bg-gray-800 rounded-lg p-4">
        <div className="flex items-center justify-center gap-3 mb-4 flex-wrap">
          <button
            onClick={handleReset}
            className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
          >
            Reset
          </button>
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded disabled:opacity-40"
          >
            Previous
          </button>
          <button
            onClick={() => setIsPlaying((p) => !p)}
            disabled={isLast && !isPlaying}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded font-bold disabled:opacity-40"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={handleNext}
            disabled={isLast}
            className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>

        <div className="flex items-center gap-4 justify-center">
          <label className="text-sm text-gray-400">
            Delay: {delay}ms
          </label>
          <input
            type="range"
            min="200"
            max="2500"
            step="100"
            value={delay}
            onChange={(e) => setDelay(parseInt(e.target.value, 10))}
            className="w-64"
          />
        </div>
      </div>

      {/* Pseudocode */}
      <div className="bg-gray-800 rounded-lg p-4 mt-6">
        <h3 className="text-lg font-bold mb-2">Pseudocode</h3>
        <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION longestKSubstr(s, k):
    len = LENGTH(s)
    count = 0
    uniqueCount = EMPTY_MAP()        // character -> frequency
    low = 0
    high = 0

    WHILE high < len:
        INCREMENT uniqueCount[s[high]] BY 1

        IF SIZE(uniqueCount) <= k:
            longestKWord = (high - low) + 1
            IF count < longestKWord:
                count = longestKWord
            high = high + 1

        WHILE SIZE(uniqueCount) > k:
            DECREMENT uniqueCount[s[low]] BY 1

            IF uniqueCount[s[low]] == 0:
                REMOVE s[low] FROM uniqueCount
                high = high + 1

            low = low + 1

    IF SIZE(uniqueCount) == k:
        RETURN count
    ELSE:
        RETURN -1
END FUNCTION`}</pre>
      </div>
    </div>
  );
}