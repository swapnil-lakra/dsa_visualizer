import { useState, useMemo, useEffect, useRef } from 'react';

interface Step {
  arr: number[];
  k: number;
  sum: number;
  result: number;
  windowStart: number | null;
  windowEnd: number | null;
  bestWindowStart: number | null;
  removedIdx?: number;
  addedIdx?: number;
  action:
    | 'invalid'
    | 'init'
    | 'build'
    | 'set-initial-result'
    | 'slide'
    | 'update-best'
    | 'end';
  description: string;
}

function generateSteps(inputArr: number[], k: number): Step[] {
  const steps: Step[] = [];
  const arr = [...inputArr];
  const n = arr.length;

  // Edge case: invalid k
  if (k <= 0 || k > n) {
    steps.push({
      arr: [...arr],
      k,
      sum: 0,
      result: 0,
      windowStart: null,
      windowEnd: null,
      bestWindowStart: null,
      action: 'invalid',
      description: `Invalid input: k = ${k}, array length = ${n}. k must be in range 1..${n}. Return 0.`,
    });
    return steps;
  }

  // Init
  steps.push({
    arr: [...arr],
    k,
    sum: 0,
    result: 0,
    windowStart: 0,
    windowEnd: k - 1,
    bestWindowStart: null,
    action: 'init',
    description: `Initialize. Goal: find maximum sum of any ${k} consecutive elements. Target window = [0..${k - 1}].`,
  });

  // Build first window
  let sum = 0;
  for (let i = 0; i < k; i++) {
    sum += arr[i];
    steps.push({
      arr: [...arr],
      k,
      sum,
      result: 0,
      windowStart: 0,
      windowEnd: i,
      bestWindowStart: null,
      action: 'build',
      description: `Build first window: sum += arr[${i}] (${arr[i]}) → sum = ${sum}`,
    });
  }

  // Set initial result
  let result = sum;
  let bestWindowStart = 0;
  steps.push({
    arr: [...arr],
    k,
    sum,
    result,
    windowStart: 0,
    windowEnd: k - 1,
    bestWindowStart,
    action: 'set-initial-result',
    description: `First window [0..${k - 1}] complete. result = sum = ${result} (current best). Now slide the window right.`,
  });

  // Slide window
  for (let newEnd = k; newEnd < n; newEnd++) {
    const removedIdx = newEnd - k;
    const addedIdx = newEnd;
    const newSum = sum - arr[removedIdx] + arr[addedIdx];
    const newStart = removedIdx + 1;

    steps.push({
      arr: [...arr],
      k,
      sum: newSum,
      result,
      windowStart: newStart,
      windowEnd: addedIdx,
      bestWindowStart,
      removedIdx,
      addedIdx,
      action: 'slide',
      description: `Slide right: remove arr[${removedIdx}] (${arr[removedIdx]}), add arr[${addedIdx}] (${arr[addedIdx]}). sum = ${sum} - ${arr[removedIdx]} + ${arr[addedIdx]} = ${newSum}. Window = [${newStart}..${addedIdx}]`,
    });

    sum = newSum;

    if (sum > result) {
      result = sum;
      bestWindowStart = newStart;
      steps.push({
        arr: [...arr],
        k,
        sum,
        result,
        windowStart: newStart,
        windowEnd: addedIdx,
        bestWindowStart,
        action: 'update-best',
        description: `New best! sum (${sum}) > old result. result = ${result}, best window = [${newStart}..${addedIdx}]`,
      });
    }
  }

  steps.push({
    arr: [...arr],
    k,
    sum,
    result,
    windowStart: null,
    windowEnd: null,
    bestWindowStart,
    action: 'end',
    description: `Done! Maximum sum of any ${k}-element window = ${result} (best window [${bestWindowStart}..${bestWindowStart + k - 1}])`,
  });

  return steps;
}

const actionColors: Record<Step['action'], string> = {
  invalid: 'bg-red-600',
  init: 'bg-blue-500',
  build: 'bg-yellow-500',
  'set-initial-result': 'bg-green-500',
  slide: 'bg-purple-500',
  'update-best': 'bg-emerald-500',
  end: 'bg-green-700',
};

export default function MaxSubarraySumVisualizer() {
  const [inputArray, setInputArray] = useState('2, 1, 5, 1, 3, 2');
  const [kInput, setKInput] = useState('3');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [delay, setDelay] = useState(900);
  const timerRef = useRef<number | null>(null);

  const parsedArray = useMemo(
    () =>
      inputArray
        .split(',')
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => !isNaN(n)),
    [inputArray]
  );

  const parsedK = useMemo(() => parseInt(kInput, 10), [kInput]);

  const steps = useMemo(() => {
    if (parsedArray.length === 0 || isNaN(parsedK)) return [];
    return generateSteps(parsedArray, parsedK);
  }, [parsedArray, parsedK]);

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
    const len = 6 + Math.floor(Math.random() * 4);
    const arr = Array.from(
      { length: len },
      () => Math.floor(Math.random() * 10) + 1
    );
    const k = 2 + Math.floor(Math.random() * (len - 2));
    setInputArray(arr.join(', '));
    setKInput(String(k));
  };

  const handleExample = () => {
    setInputArray('2, 1, 5, 1, 3, 2');
    setKInput('3');
  };

  // Empty steps guard (invalid number input for k)
  if (!step) {
    return (
      <div>
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm text-gray-400 mb-1">
                Array (comma separated)
              </label>
              <input
                type="text"
                value={inputArray}
                onChange={(e) => setInputArray(e.target.value)}
                className="w-full bg-gray-700 rounded px-3 py-2 text-white"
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
          </div>
        </div>
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          Array aur k valid numbers hone chahiye.
        </div>
      </div>
    );
  }

  const n = step.arr.length;

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm text-gray-400 mb-1">
              Array (comma separated)
            </label>
            <input
              type="text"
              value={inputArray}
              onChange={(e) => setInputArray(e.target.value)}
              className="w-full bg-gray-700 rounded px-3 py-2 text-white"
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
        </div>
      </div>

      {/* Array Visualization */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold flex justify-between items-center">
          <span>Array</span>
          {step.k > 0 && step.k <= n && (
            <span className="text-gray-400 normal-case">
              Window size k = {step.k}
            </span>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {step.arr.map((val, idx) => {
            const inWindow =
              step.windowStart !== null &&
              step.windowEnd !== null &&
              idx >= step.windowStart &&
              idx <= step.windowEnd;

            const isRemoving = step.removedIdx === idx;
            const isAdding = step.addedIdx === idx;
            const isBest =
              step.bestWindowStart !== null &&
              idx >= step.bestWindowStart &&
              idx <= step.bestWindowStart + step.k - 1 &&
              (step.action === 'end' ||
                step.action === 'update-best' ||
                step.action === 'set-initial-result');

            let bg = 'bg-gray-700';
            let ring = '';

            if (isBest) {
              bg = 'bg-green-600';
            } else if (isRemoving) {
              bg = 'bg-red-600';
              ring = 'ring-2 ring-red-400';
            } else if (isAdding) {
              bg = 'bg-green-500';
              ring = 'ring-2 ring-green-400';
            } else if (inWindow) {
              bg =
                step.action === 'init' ? 'bg-blue-600/40' : 'bg-blue-600';
            }

            return (
              <div key={idx} className="flex flex-col items-center">
                <div className="h-5 text-xs font-bold mb-1">
                  {isRemoving && (
                    <span className="text-red-400">← OUT</span>
                  )}
                  {isAdding && (
                    <span className="text-green-400">→ IN</span>
                  )}
                </div>
                <div
                  className={`w-14 h-14 rounded flex items-center justify-center font-bold text-lg transition-all duration-300 ${bg} ${ring}`}
                >
                  {val}
                </div>
                <div className="text-xs text-gray-400 mt-1">{idx}</div>
              </div>
            );
          })}
        </div>

        {/* Window bounds */}
        {step.windowStart !== null && step.windowEnd !== null && (
          <div className="flex justify-center mt-4 text-sm">
            <span className="text-blue-400 font-mono">
              window: [{step.windowStart}..{step.windowEnd}]
            </span>
          </div>
        )}

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-6">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
            Current window
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-red-600 inline-block" />
            Removed
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-green-500 inline-block" />
            Added
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-green-600 inline-block" />
            Best window
          </span>
        </div>
      </div>

      {/* Sum + Result Panel */}
      <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-green-600/10 border border-blue-500/30 rounded-lg p-4 mb-6">
        <div className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3 text-center">
          Current State
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              sum (current window)
            </div>
            <div className="text-2xl font-bold text-blue-400">
              {step.sum}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              result (best so far)
            </div>
            <div
              className={`text-2xl font-bold text-green-400 transition-all ${
                step.action === 'update-best' ? 'scale-110' : ''
              }`}
            >
              {step.result}
            </div>
          </div>
        </div>
      </div>

      {/* Step Info */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <span
            className={`px-3 py-1 rounded text-sm font-bold text-white ${
              actionColors[step.action]
            }`}
          >
            {step.action}
          </span>
          <span className="text-sm text-gray-400">
            Step {currentStep + 1} / {steps.length}
          </span>
        </div>
        <p className="text-lg">{step.description}</p>
      </div>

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
            max="2000"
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
        <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION maxSubarraySum(arr, k):
    len = LENGTH(arr)
    low = 0
    high = k - 1
    result = 0
    sum = 0

    IF k <= 0 OR k > len:
        RETURN 0

    FOR i = 0 TO k - 1:
        result = result + arr[i]
        sum = sum + arr[i]

    low = low + 1
    high = high + 1

    WHILE high < len:
        sum = (sum - arr[low - 1]) + arr[high]

        IF sum > result:
            result = sum

        low = low + 1
        high = high + 1

    RETURN result`}</pre>
      </div>
    </div>
  );
}