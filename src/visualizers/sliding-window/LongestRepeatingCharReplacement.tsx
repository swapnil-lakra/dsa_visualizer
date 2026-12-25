import { useState, useMemo, useEffect, useRef } from 'react';

type Action =
  | 'init'
  | 'add'
  | 'too-many'
  | 'shrink'
  | 'check-ok'
  | 'update-best'
  | 'end';

interface Step {
  s: string;
  k: number;
  count: number[];
  maxFreq: number;
  ans: number;
  low: number;
  high: number;
  windowEnd: number;
  windowLen: number;
  replacementsNeeded: number;
  action: Action;
  description: string;
  highlightIdx?: number;
  removedIdx?: number;
}

function generateSteps(inputStr: string, k: number): Step[] {
  const steps: Step[] = [];
  const s = inputStr.toUpperCase().replace(/[^A-Z]/g, '');
  const n = s.length;

  const count = Array(26).fill(0);
  let maxFreq = 0;
  let ans = 0;
  let low = 0;
  let windowEnd = -1;

  if (n === 0) {
    steps.push({
      s, k, count: [...count], maxFreq, ans, low, high: 0, windowEnd: -1,
      windowLen: 0, replacementsNeeded: 0,
      action: 'end',
      description: 'String empty hai — return 0.',
    });
    return steps;
  }

  steps.push({
    s, k, count: [...count], maxFreq, ans, low, high: 0, windowEnd: -1,
    windowLen: 0, replacementsNeeded: 0,
    action: 'init',
    description: `Init: count[26] = zeros, maxFreq = 0, ans = 0, low = 0. Goal: longest window where (windowLen − maxFreq) ≤ ${k}. NOTE: maxFreq is only ever INCREASED (never decreased) — intentional optimization.`,
  });

  for (let high = 0; high < n; high++) {
    const ch = s[high];
    const idx = ch.charCodeAt(0) - 65;
    count[idx]++;
    windowEnd = high;
    if (count[idx] > maxFreq) maxFreq = count[idx];

    const windowLen = high - low + 1;
    const replacementsNeeded = windowLen - maxFreq;

    steps.push({
      s, k, count: [...count], maxFreq, ans, low, high, windowEnd,
      windowLen, replacementsNeeded,
      action: 'add',
      highlightIdx: high,
      description: `Add '${ch}' at index ${high}. count['${ch}'] = ${count[idx]}. maxFreq = MAX(prev, ${count[idx]}) = ${maxFreq}. Window [${low}..${high}], len = ${windowLen}. Replacements = ${windowLen} − ${maxFreq} = ${replacementsNeeded}.`,
    });

    if (replacementsNeeded > k) {
      steps.push({
        s, k, count: [...count], maxFreq, ans, low, high, windowEnd,
        windowLen, replacementsNeeded,
        action: 'too-many',
        description: `Replacements (${replacementsNeeded}) > k (${k}) — window invalid. Shrink from left.`,
      });

      while (high - low + 1 - maxFreq > k) {
        const oldLow = low;
        const leftChar = s[low];
        const leftIdx = leftChar.charCodeAt(0) - 65;
        const prevCount = count[leftIdx];
        count[leftIdx]--;
        low++;

        const newWindowLen = high - low + 1;
        const newReplacements = newWindowLen - maxFreq;

        steps.push({
          s, k, count: [...count], maxFreq, ans, low, high, windowEnd,
          windowLen: newWindowLen, replacementsNeeded: newReplacements,
          action: 'shrink',
          removedIdx: oldLow,
          description: `Remove s[${oldLow}] = '${leftChar}' (count ${prevCount} → ${count[leftIdx]}). low++ → ${low}. New window len = ${newWindowLen}, replacements = ${newWindowLen} − ${maxFreq} = ${newReplacements} ${newReplacements <= k ? '≤ k — valid!' : '> k — need more shrink'}.`,
        });
      }
    }

    const finalWindowLen = high - low + 1;
    const finalReplacements = finalWindowLen - maxFreq;
    const oldAns = ans;
    const isBetter = finalWindowLen > ans;
    if (isBetter) ans = finalWindowLen;

    steps.push({
      s, k, count: [...count], maxFreq, ans, low, high, windowEnd,
      windowLen: finalWindowLen, replacementsNeeded: finalReplacements,
      action: isBetter ? 'update-best' : 'check-ok',
      description: isBetter
        ? `Window [${low}..${high}] valid (replacements ${finalReplacements} ≤ ${k}). ans = MAX(${oldAns}, ${finalWindowLen}) → ans = ${ans} (new best!).`
        : `Window [${low}..${high}] valid (replacements ${finalReplacements} ≤ ${k}). len (${finalWindowLen}) not better than ans (${ans}).`,
    });
  }

  steps.push({
    s, k, count: [...count], maxFreq, ans, low, high: n, windowEnd: n - 1,
    windowLen: 0, replacementsNeeded: 0,
    action: 'end',
    description: `Done! Longest window with at most ${k} replacements = ${ans}.`,
  });

  return steps;
}

const actionColors: Record<Action, string> = {
  init: 'bg-blue-500',
  add: 'bg-purple-500',
  'too-many': 'bg-orange-500',
  shrink: 'bg-orange-600',
  'check-ok': 'bg-yellow-500',
  'update-best': 'bg-green-500',
  end: 'bg-green-700',
};

export default function LongestRepeatingCharReplacementVisualizer() {
  const [inputStr, setInputStr] = useState('ABAB');
  const [kInput, setKInput] = useState('2');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [delay, setDelay] = useState(1000);
  const timerRef = useRef<number | null>(null);

  const parsedK = useMemo(() => parseInt(kInput, 10), [kInput]);

  const hasInvalidChars = useMemo(
    () => /[^a-zA-Z]/.test(inputStr),
    [inputStr]
  );

  const steps = useMemo(() => {
    if (isNaN(parsedK) || parsedK < 0) return [];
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
    const chars = 'ABCD';
    const len = 6 + Math.floor(Math.random() * 5);
    let out = '';
    for (let i = 0; i < len; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    setInputStr(out);
    setKInput(String(1 + Math.floor(Math.random() * 3)));
  };

  const handleExample1 = () => {
    setInputStr('ABAB');
    setKInput('2');
  };
  const handleExample2 = () => {
    setInputStr('AABABBA');
    setKInput('1');
  };

  if (!step) {
    return (
      <div>
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-50">
              <label className="block text-sm text-gray-400 mb-1">
                String (A-Z; lowercase auto-converted, non-letters stripped)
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
            <button onClick={handleRandom} className="bg-blue-600 hover:bg-blue-700 rounded px-4 py-2">Random</button>
            <button onClick={handleExample1} className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2">Example 1</button>
            <button onClick={handleExample2} className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2">Example 2</button>
          </div>
        </div>
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          k must be &gt;= 0 and string valid hona chahiye.
        </div>
      </div>
    );
  }

  const n = step.s.length;
  const valid = step.replacementsNeeded <= step.k;

  const maxCount = Math.max(...step.count);
  const maxCountIdx = step.count.indexOf(maxCount);
  const maxFreqStale = step.maxFreq > maxCount && step.windowLen > 0;

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-50">
            <label className="block text-sm text-gray-400 mb-1">
              String (A-Z)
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
          <button onClick={handleRandom} className="bg-blue-600 hover:bg-blue-700 rounded px-4 py-2">Random</button>
          <button onClick={handleExample1} className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2">Example 1</button>
          <button onClick={handleExample2} className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2">Example 2</button>
        </div>
        {hasInvalidChars && (
          <div className="mt-3 text-sm text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 rounded px-3 py-2">
            ⚠️ Non-letter characters detected. They'll be stripped (only A-Z processed).
          </div>
        )}
      </div>

      {/* String Visualization */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold flex justify-between items-center flex-wrap gap-2">
          <span>String (window highlighted)</span>
          {step.windowEnd >= step.low && step.windowEnd >= 0 && (
            <span className="text-blue-400 normal-case text-xs font-normal">
              Window: [{step.low}..{step.windowEnd}] (len {step.windowLen})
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
                  {ch}
                </div>
                <div className="text-xs text-gray-400 mt-1">{idx}</div>
              </div>
            );
          })}
        </div>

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
            Removed
          </span>
        </div>
      </div>

      {/* Frequency Grid (count[26]) */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold">
          count[26] — frequency of A..Z in current window
        </div>
        <div className="flex flex-wrap justify-center gap-1">
          {Array.from({ length: 26 }, (_, i) => {
            const char = String.fromCharCode(65 + i);
            const cnt = step.count[i];
            const isActive = cnt > 0;
            const isMaxFreqChar = isActive && cnt === step.maxFreq;

            let bg = 'bg-gray-700/40';
            let textColor = 'text-gray-600';

            if (isMaxFreqChar) {
              bg = 'bg-yellow-600';
              textColor = 'text-white';
            } else if (isActive) {
              bg = 'bg-blue-600';
              textColor = 'text-white';
            }

            return (
              <div
                key={i}
                className={`w-9 rounded flex flex-col items-center justify-center py-1.5 transition-all duration-300 ${bg}`}
              >
                <span className={`text-xs font-bold ${textColor}`}>{char}</span>
                <span className={`text-sm font-bold ${textColor}`}>{cnt}</span>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-4">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-yellow-600 inline-block" />
            char with count == maxFreq
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
            active (count &gt; 0)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-gray-700/40 inline-block" />
            unused (count = 0)
          </span>
        </div>
        {maxFreqStale && (
          <div className="mt-3 text-xs text-yellow-400/80 text-center italic">
            Note: maxFreq ({step.maxFreq}) is stale — no char currently has
            count {step.maxFreq}. Current max count is {maxCount} (
            {String.fromCharCode(65 + maxCountIdx)}). This is by design
            (optimization).
          </div>
        )}
      </div>

      {/* Replacements Check Panel */}
      <div
        className={`rounded-lg p-4 mb-6 border-2 ${
          valid
            ? 'bg-green-500/10 border-green-500/50'
            : 'bg-red-500/10 border-red-500/50'
        }`}
      >
        <div className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3 text-center">
          Replacements Check (windowLen − maxFreq vs k)
        </div>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <div className="text-center">
            <div className="text-xs text-gray-500 uppercase mb-1">
              windowLen
            </div>
            <div className="text-3xl font-bold text-blue-400">
              {step.windowLen}
            </div>
          </div>
          <div className="text-3xl text-gray-500">−</div>
          <div className="text-center">
            <div className="text-xs text-gray-500 uppercase mb-1">maxFreq</div>
            <div className="text-3xl font-bold text-yellow-400">
              {step.maxFreq}
            </div>
          </div>
          <div className="text-3xl text-gray-500">=</div>
          <div className="text-center">
            <div className="text-xs text-gray-500 uppercase mb-1">
              replacements
            </div>
            <div
              className={`text-3xl font-bold ${
                valid ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {step.replacementsNeeded}
            </div>
          </div>
          <div className="text-3xl text-gray-500">{valid ? '≤' : '>'}</div>
          <div className="text-center">
            <div className="text-xs text-gray-500 uppercase mb-1">k</div>
            <div className="text-3xl font-bold text-white">{step.k}</div>
          </div>
          <div
            className={`px-3 py-1 rounded font-bold text-white text-sm ml-2 ${
              valid ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            {valid ? '✓ valid' : '✗ shrink needed'}
          </div>
        </div>
      </div>

      {/* Stats Panel */}
      <div className="bg-linear-to-r from-yellow-600/10 via-blue-600/10 to-green-600/10 border border-blue-500/30 rounded-lg p-4 mb-6">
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
            <div className="text-xl font-bold text-red-400">{step.high}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              maxFreq
            </div>
            <div className="text-xl font-bold text-yellow-400">
              {step.maxFreq}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              ans (best)
            </div>
            <div
              className={`text-xl font-bold text-green-400 transition-all ${
                step.action === 'update-best' ? 'scale-125' : ''
              }`}
            >
              {step.ans}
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
            return <span className="text-green-400">{step.ans}</span>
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
        <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION characterReplacement(s, k):
    count = ARRAY OF SIZE 26 INITIALIZED TO 0
    maxFreq = 0
    ans = 0
    low = 0

    FOR high = 0 TO LENGTH(s) - 1:
        ch = s[high]
        idx = ASCII(ch) - ASCII('A')
        count[idx] = count[idx] + 1
        maxFreq = MAX(maxFreq, count[idx])

        WHILE (high - low + 1) - maxFreq > k:
            leftIdx = ASCII(s[low]) - ASCII('A')
            count[leftIdx] = count[leftIdx] - 1
            low = low + 1

        ans = MAX(ans, (high - low) + 1)

    RETURN ans
END FUNCTION`}</pre>
      </div>
    </div>
  );
}