import { useState, useMemo, useEffect, useRef } from 'react';

type Action =
  | 'init'
  | 'add'
  | 'all-unique'
  | 'update-best'
  | 'has-duplicates'
  | 'shrink'
  | 'remove'
  | 'end';

interface Step {
  s: string;
  map: Record<string, number>;
  low: number;
  high: number;
  windowEnd: number;
  windowLen: number;
  count: number;
  action: Action;
  description: string;
  highlightIdx?: number;
  removedIdx?: number;
}

function generateSteps(inputStr: string): Step[] {
  const steps: Step[] = [];
  const s = inputStr;
  const n = s.length;

  if (n === 0) {
    steps.push({
      s, map: {}, low: 0, high: 0, windowEnd: -1, windowLen: 0, count: 0,
      action: 'end',
      description: 'String is empty — return 0.',
    });
    return steps;
  }

  const map: Record<string, number> = {};
  let low = 0;
  let high = 0;
  let count = 0;
  let windowEnd = -1;

  steps.push({
    s, map: {}, low, high, windowEnd, windowLen: 0, count,
    action: 'init',
    description:
      'Initialize: low = 0, high = 0, map = {}, count = 0. NOTE: iss pseudocode me k = current window length (high - low + 1), NOT a target unique count. Check size == k means "all chars in window are unique".',
  });

  while (high < n) {
    const ch = s[high];
    map[ch] = (map[ch] || 0) + 1;
    windowEnd = high;
    const k = high - low + 1;
    const size = Object.keys(map).length;

    steps.push({
      s, map: { ...map }, low, high, windowEnd, windowLen: k, count,
      action: 'add',
      highlightIdx: high,
      description: `Add s[${high}] = '${ch}'. Window [${low}..${high}], k = ${k}, map size = ${size}. Map: ${Object.entries(map)
        .map(([c, cnt]) => `${c}:${cnt}`)
        .join(', ')}.`,
    });

    if (size === k) {
      const isBetter = k > count;
      if (isBetter) count = k;

      steps.push({
        s, map: { ...map }, low, high, windowEnd, windowLen: k, count,
        action: isBetter ? 'update-best' : 'all-unique',
        description: isBetter
          ? `size (${size}) == k (${k}) → all unique! New best: count = ${count}.`
          : `size (${size}) == k (${k}) → all unique! k (${k}) not better than count (${count}).`,
      });
    } else {
      steps.push({
        s, map: { ...map }, low, high, windowEnd, windowLen: k, count,
        action: 'has-duplicates',
        description: `size (${size}) < k (${k}) → duplicates present. Shrink from left until all chars unique.`,
      });

      while (low < high && Object.keys(map).length < high - low + 1) {
        const oldLow = low;
        const rmChar = s[low];
        const prevCount = map[rmChar];
        map[rmChar]--;

        if (map[rmChar] === 0) {
          delete map[rmChar];
          low++;
          steps.push({
            s, map: { ...map }, low, high, windowEnd, windowLen: high - low + 1, count,
            action: 'remove',
            removedIdx: oldLow,
            description: `Remove s[${oldLow}] = '${rmChar}' (count ${prevCount} → 0, deleted). low++ → ${low}. Map size = ${Object.keys(map).length}, new window len = ${high - low + 1}.`,
          });
        } else {
          low++;
          steps.push({
            s, map: { ...map }, low, high, windowEnd, windowLen: high - low + 1, count,
            action: 'shrink',
            removedIdx: oldLow,
            description: `Remove s[${oldLow}] = '${rmChar}' (count ${prevCount} → ${map[rmChar]}, still in map). low++ → ${low}. Map size = ${Object.keys(map).length}, new window len = ${high - low + 1}.`,
          });
        }
      }
    }

    high++;
  }

  windowEnd = high - 1;

  steps.push({
    s, map: { ...map }, low, high, windowEnd, windowLen: 0, count,
    action: 'end',
    description: `Done! Longest substring without repeating characters = ${count}.`,
  });

  return steps;
}

const actionColors: Record<Action, string> = {
  init: 'bg-blue-500',
  add: 'bg-purple-500',
  'all-unique': 'bg-yellow-500',
  'update-best': 'bg-green-500',
  'has-duplicates': 'bg-orange-500',
  shrink: 'bg-orange-600',
  remove: 'bg-red-600',
  end: 'bg-green-700',
};

export default function LongestSubstringNoRepeatVisualizer() {
  const [inputStr, setInputStr] = useState('abcabcbb');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [delay, setDelay] = useState(1000);
  const timerRef = useRef<number | null>(null);

  const steps = useMemo(() => generateSteps(inputStr), [inputStr]);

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
    const chars = 'abcdef';
    const len = 8 + Math.floor(Math.random() * 5);
    let out = '';
    for (let i = 0; i < len; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    setInputStr(out);
  };

  const handleExample = () => setInputStr('abcabcbb');
  const handleSimple = () => setInputStr('pwwkew');

  if (!step) return null;

  const n = step.s.length;
  const size = Object.keys(step.map).length;
  const windowLen = step.windowLen;
  const allUnique = windowLen > 0 && size === windowLen;

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-50">
            <label className="block text-sm text-gray-400 mb-1">
              String (lowercase recommended)
            </label>
            <input
              type="text"
              value={inputStr}
              onChange={(e) => setInputStr(e.target.value)}
              className="w-full bg-gray-700 rounded px-3 py-2 text-white font-mono"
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
          <span>String</span>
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
            const isRepeating = inWindow && (step.map[ch] || 0) > 1;

            let bg = 'bg-gray-700';
            let ring = '';

            if (isRemoved) {
              bg = 'bg-orange-600';
              ring = 'ring-2 ring-orange-400';
            } else if (isJustAdded) {
              bg = 'bg-green-500';
              ring = 'ring-2 ring-green-400';
            } else if (inWindow) {
              bg = isRepeating ? 'bg-yellow-600' : 'bg-blue-600';
            }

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
                  {ch === ' ' ? '·' : ch}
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
            In window (unique)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-yellow-600 inline-block" />
            In window (repeating)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-green-500 inline-block" />
            Just added
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-orange-600 inline-block" />
            Removed
          </span>
        </div>
      </div>

      {/* All-Unique Status Panel */}
      {windowLen > 0 && (
        <div
          className={`rounded-lg p-4 mb-4 border-2 ${
            allUnique
              ? 'bg-green-500/10 border-green-500/50'
              : 'bg-red-500/10 border-red-500/50'
          }`}
        >
          <div className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3 text-center">
            All-Unique Check (size == k)
          </div>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <div className="text-center">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                Map size
              </div>
              <div
                className={`text-3xl font-bold ${
                  allUnique ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {size}
              </div>
            </div>
            <div className="text-3xl text-gray-500 font-bold">
              {allUnique ? '==' : '<'}
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                Window length (k)
              </div>
              <div className="text-3xl font-bold text-blue-400">
                {windowLen}
              </div>
            </div>
            <div
              className={`px-4 py-2 rounded-lg font-bold text-white ml-4 ${
                allUnique ? 'bg-green-500' : 'bg-red-500'
              }`}
            >
              {allUnique ? '✅ All unique' : '⚠️ Duplicates'}
            </div>
          </div>
        </div>
      )}

      {/* Map Display */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold">
          Map (character → frequency)
        </div>
        {size === 0 ? (
          <div className="text-gray-500 text-sm italic">Map is empty</div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {Object.entries(step.map).map(([char, cnt]) => {
              const isDup = cnt > 1;
              return (
                <div
                  key={char}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 border transition-all ${
                    isDup
                      ? 'bg-yellow-600/20 border-yellow-500/50'
                      : 'bg-gray-700 border-gray-600'
                  }`}
                >
                  <span className="font-bold text-blue-400 text-lg font-mono">
                    {char === ' ' ? '·' : char}
                  </span>
                  <span className="text-gray-500">:</span>
                  <span
                    className={`font-bold text-lg ${
                      isDup ? 'text-yellow-400' : 'text-white'
                    }`}
                  >
                    {cnt}
                  </span>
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
              window len (k)
            </div>
            <div className="text-xl font-bold text-blue-400">
              {windowLen}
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
      {step.action === 'end' && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-6">
          <h3 className="text-green-400 font-bold mb-2">Final Result</h3>
          <div className="text-2xl font-bold">
            return <span className="text-green-400">{step.count}</span>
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
        <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION lengthOfLongestSubstring(s):
    len = LENGTH(s)
    count = 0
    uniqueCount = EMPTY_MAP()        // character -> frequency
    low = 0
    high = 0

    WHILE high < len:
        INCREMENT uniqueCount[s[high]] BY 1
        k = (high - low) + 1

        IF SIZE(uniqueCount) == k:
            IF count < k:
                count = k

        WHILE low < high AND SIZE(uniqueCount) < (high - low) + 1:
            rmChar = s[low]
            DECREMENT uniqueCount[rmChar] BY 1

            IF uniqueCount[rmChar] == 0:
                REMOVE rmChar FROM uniqueCount

            low = low + 1

        high = high + 1

    RETURN count`}</pre>
      </div>
    </div>
  );
}