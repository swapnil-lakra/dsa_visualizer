import { useState, useMemo, useEffect, useRef } from 'react';

interface Step {
  nums: number[];
  target: number;
  low: number;
  high: number;
  sum: number;
  result: number; // Infinity allowed
  bestStart: number | null;
  bestEnd: number | null;
  count: number | null;
  removedIdx?: number;
  addedIdx?: number;
  action:
    | 'init'
    | 'init-empty'
    | 'check'
    | 'update-result'
    | 'shrink'
    | 'expand'
    | 'no-solution'
    | 'end';
  description: string;
}

function generateSteps(inputNums: number[], target: number): Step[] {
  const steps: Step[] = [];
  const nums = [...inputNums];
  const n = nums.length;

  if (n <= 0) {
    steps.push({
      nums: [],
      target,
      low: 0,
      high: 0,
      sum: 0,
      result: Infinity,
      bestStart: null,
      bestEnd: null,
      count: null,
      action: 'init-empty',
      description: 'Array empty hai — return 0',
    });
    return steps;
  }

  let low = 0;
  let high = 0;
  let sum = nums[high];
  let result = Infinity;
  let bestStart: number | null = null;
  let bestEnd: number | null = null;

  steps.push({
    nums: [...nums],
    target,
    low,
    high,
    sum,
    result,
    bestStart,
    bestEnd,
    count: null,
    action: 'init',
    description: `Initialize: low = 0, high = 0, sum = nums[0] = ${sum}, result = ∞ (no solution yet).`,
  });

  while (high < n) {
    while (sum >= target) {
      const count = high - low + 1;
      steps.push({
        nums: [...nums],
        target,
        low,
        high,
        sum,
        result,
        bestStart,
        bestEnd,
        count,
        action: 'check',
        description: `sum (${sum}) >= target (${target}) — valid window [${low}..${high}], count = ${count}`,
      });

      if (count < result) {
        result = count;
        bestStart = low;
        bestEnd = high;
        steps.push({
          nums: [...nums],
          target,
          low,
          high,
          sum,
          result,
          bestStart,
          bestEnd,
          count,
          action: 'update-result',
          description: `New best! count (${count}) < old result. result = ${count}, best window = [${low}..${high}]`,
        });
      }

      const oldLow = low;
      low++;
      sum = sum - nums[oldLow];

      steps.push({
        nums: [...nums],
        target,
        low,
        high,
        sum,
        result,
        bestStart,
        bestEnd,
        count: null,
        removedIdx: oldLow,
        action: 'shrink',
        description: `Shrink: low++ → ${low}, sum -= nums[${oldLow}] (${nums[oldLow]}) → sum = ${sum}`,
      });
    }

    high++;
    if (high >= n) {
      break;
    }
    sum = sum + nums[high];

    steps.push({
      nums: [...nums],
      target,
      low,
      high,
      sum,
      result,
      bestStart,
      bestEnd,
      count: null,
      addedIdx: high,
      action: 'expand',
      description: `Expand: high++ → ${high}, sum += nums[${high}] (${nums[high]}) → sum = ${sum}, window = [${low}..${high}]`,
    });
  }

  if (result !== Infinity) {
    steps.push({
      nums: [...nums],
      target,
      low,
      high,
      sum,
      result,
      bestStart,
      bestEnd,
      count: null,
      action: 'end',
      description: `Done! Minimum window length = ${result} (best window [${bestStart}..${bestEnd}])`,
    });
  } else {
    steps.push({
      nums: [...nums],
      target,
      low,
      high,
      sum,
      result,
      bestStart,
      bestEnd,
      count: null,
      action: 'no-solution',
      description: `Done! No subarray has sum >= ${target}. Return 0.`,
    });
  }

  return steps;
}

const actionColors: Record<Step['action'], string> = {
  init: 'bg-blue-500',
  'init-empty': 'bg-red-600',
  check: 'bg-yellow-500',
  'update-result': 'bg-green-500',
  shrink: 'bg-orange-500',
  expand: 'bg-purple-500',
  'no-solution': 'bg-red-600',
  end: 'bg-green-700',
};

export default function MinSizeSubarraySumVisualizer() {
  const [inputArray, setInputArray] = useState('2, 3, 1, 2, 4, 3');
  const [targetInput, setTargetInput] = useState('7');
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

  const parsedTarget = useMemo(() => parseInt(targetInput, 10), [targetInput]);

  const steps = useMemo(() => {
    if (parsedArray.length === 0 || isNaN(parsedTarget)) return [];
    return generateSteps(parsedArray, parsedTarget);
  }, [parsedArray, parsedTarget]);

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
    const len = 5 + Math.floor(Math.random() * 5);
    const arr = Array.from(
      { length: len },
      () => Math.floor(Math.random() * 8) + 1
    );
    const total = arr.reduce((a, b) => a + b, 0);
    const target = 4 + Math.floor(Math.random() * Math.max(1, total));
    setInputArray(arr.join(', '));
    setTargetInput(String(target));
  };

  const handleExample = () => {
    setInputArray('2, 3, 1, 2, 4, 3');
    setTargetInput('7');
  };

  const handleNoSolution = () => {
    setInputArray('1, 2, 3, 4');
    setTargetInput('100');
  };

  if (!step) {
    return (
      <div>
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-50">
              <label className="block text-sm text-gray-400 mb-1">
                Array (comma separated, positive integers)
              </label>
              <input
                type="text"
                value={inputArray}
                onChange={(e) => setInputArray(e.target.value)}
                className="w-full bg-gray-700 rounded px-3 py-2 text-white"
              />
            </div>
            <div className="w-32">
              <label className="block text-sm text-gray-400 mb-1">
                target
              </label>
              <input
                type="number"
                value={targetInput}
                onChange={(e) => setTargetInput(e.target.value)}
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
              onClick={handleNoSolution}
              className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2"
            >
              No Solution
            </button>
          </div>
        </div>
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          Array aur target valid numbers hone chahiye.
        </div>
      </div>
    );
  }

  const n = step.nums.length;

  const getCellStyle = (idx: number): { bg: string; ring: string } => {
    const inWindow = idx >= step.low && idx <= step.high;
    const inBest =
      step.bestStart !== null &&
      step.bestEnd !== null &&
      idx >= step.bestStart &&
      idx <= step.bestEnd;
    const isEnd = step.action === 'end' || step.action === 'no-solution';
    const justUpdated = step.action === 'update-result';
    const isRemoved = step.removedIdx === idx;
    const isAdded = step.addedIdx === idx;

    if (isEnd) {
      if (inBest)
        return { bg: 'bg-green-600', ring: 'ring-2 ring-green-400' };
      return { bg: 'bg-gray-700 opacity-40', ring: '' };
    }
    if (justUpdated && inWindow) {
      return { bg: 'bg-green-500', ring: 'ring-2 ring-green-300' };
    }
    if (isRemoved) {
      return {
        bg: 'bg-gray-700 opacity-60',
        ring: 'ring-2 ring-orange-400',
      };
    }
    if (isAdded) {
      return { bg: 'bg-blue-600', ring: 'ring-2 ring-green-400' };
    }
    if (inWindow) {
      return { bg: 'bg-blue-600', ring: '' };
    }
    if (inBest) {
      return { bg: 'bg-green-600/30', ring: 'ring-1 ring-green-500/50' };
    }
    return { bg: 'bg-gray-700', ring: '' };
  };

  const currentWindowLen = Math.max(0, step.high - step.low + 1);

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-50">
            <label className="block text-sm text-gray-400 mb-1">
              Array (comma separated, positive integers)
            </label>
            <input
              type="text"
              value={inputArray}
              onChange={(e) => setInputArray(e.target.value)}
              className="w-full bg-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <div className="w-32">
            <label className="block text-sm text-gray-400 mb-1">
              target
            </label>
            <input
              type="number"
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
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
            onClick={handleNoSolution}
            className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-2"
          >
            No Solution
          </button>
        </div>
      </div>

      {/* Array Visualization */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold flex justify-between items-center flex-wrap gap-2">
          <span>Array (dynamic sliding window)</span>
          {step.bestStart !== null && step.bestEnd !== null && (
            <span className="text-green-400 normal-case font-normal text-xs">
              Best window: [{step.bestStart}..{step.bestEnd}] (length{' '}
              {step.bestEnd - step.bestStart + 1})
            </span>
          )}
        </div>

        {step.nums.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            Array is empty
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-3">
            {step.nums.map((val, idx) => {
              const { bg, ring } = getCellStyle(idx);
              const showLow = step.low < n && idx === step.low;
              const showHigh = step.high < n && idx === step.high;

              return (
                <div key={idx} className="flex flex-col items-center">
                  <div className="h-6 text-xs font-bold mb-1 flex gap-2">
                    {showLow && (
                      <span className="text-blue-400">low</span>
                    )}
                    {showHigh && (
                      <span className="text-red-400">high</span>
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
        )}

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-6">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
            Current window
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-green-500 inline-block" />
            Best (just updated)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-green-600 inline-block" />
            Best (final)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-gray-700 inline-block" />
            Outside window
          </span>
        </div>
      </div>

      {/* Stats Panel */}
      <div className="bg-linear-to-r from-yellow-600/10 via-blue-600/10 to-green-600/10 border border-blue-500/30 rounded-lg p-4 mb-6">
        <div className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3 text-center">
          Current State
        </div>
        <div className="grid grid-cols-4 gap-3 text-center">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              target
            </div>
            <div className="text-xl font-bold text-yellow-400">
              {step.target}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              sum
            </div>
            <div
              className={`text-xl font-bold transition-all ${
                step.sum >= step.target
                  ? 'text-green-400'
                  : 'text-blue-400'
              }`}
            >
              {step.sum}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              window len
            </div>
            <div className="text-xl font-bold text-purple-400">
              {currentWindowLen}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              best
            </div>
            <div
              className={`text-xl font-bold text-green-400 transition-all ${
                step.action === 'update-result' ? 'scale-125' : ''
              }`}
            >
              {step.action === 'no-solution'
                ? '0'
                : step.result === Infinity
                ? '∞'
                : step.result}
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
        <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION minSubArrayLen(target, nums):
    len = LENGTH(nums)
    low = 0
    high = 0
    sum = 0
    result = INFINITY

    IF len <= 0:
        RETURN 0

    sum = nums[high]

    WHILE high < len:
        WHILE sum >= target:
            count = (high - low) + 1
            IF count < result:
                result = count
            low = low + 1
            sum = sum - nums[low - 1]

        high = high + 1
        IF high == len:
            BREAK
        sum = sum + nums[high]

    IF result != INFINITY:
        RETURN result
    ELSE:
        RETURN 0`}</pre>
      </div>
    </div>
  );
}