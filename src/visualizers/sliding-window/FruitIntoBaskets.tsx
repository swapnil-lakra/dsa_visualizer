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
  fruits: number[];
  basket: Record<string, number>; // fruitType (as string key) -> frequency
  low: number;
  high: number;
  windowEnd: number;
  count: number;
  action: Action;
  description: string;
  highlightIdx?: number;
  removedIdx?: number;
}

const K = 2; // Fixed — 2 baskets

function generateSteps(inputFruits: number[]): Step[] {
  const steps: Step[] = [];
  const fruits = [...inputFruits];
  const n = fruits.length;

  if (n === 0) {
    steps.push({
      fruits: [], basket: {}, low: 0, high: 0, windowEnd: -1, count: 0,
      action: 'end',
      description: 'Array is empty — return 0.',
    });
    return steps;
  }

  const basket: Record<string, number> = {};
  let low = 0;
  let high = 0;
  let count = 0;
  let windowEnd = -1;

  steps.push({
    fruits: [...fruits], basket: {}, low, high, windowEnd, count,
    action: 'init',
    description: `Initialize: low = 0, high = 0, basket = {}, count = 0. k = 2 (2 baskets = at most 2 unique fruit types).`,
  });

  while (high < n) {
    const addFruit = fruits[high];
    const key = String(addFruit);
    basket[key] = (basket[key] || 0) + 1;
    windowEnd = high;
    const size = Object.keys(basket).length;

    steps.push({
      fruits: [...fruits], basket: { ...basket }, low, high, windowEnd, count,
      action: 'add',
      highlightIdx: high,
      description: `Pick fruit type ${addFruit} at index ${high}. Basket: ${Object.entries(basket)
        .map(([t, c]) => `type ${t}: ${c}`)
        .join(', ')}. Distinct types = ${size}.`,
    });

    if (size <= K) {
      const basketSize = high - low + 1;
      const isBetter = basketSize > count;
      if (isBetter) count = basketSize;

      steps.push({
        fruits: [...fruits], basket: { ...basket }, low, high, windowEnd, count,
        action: isBetter ? 'update-best' : 'check-ok',
        description: isBetter
          ? `size (${size}) ≤ k (${K}). Window [${low}..${high}] = ${basketSize} fruits — new best! count = ${count}. high++ → ${high + 1}.`
          : `size (${size}) ≤ k (${K}). Window [${low}..${high}] = ${basketSize} fruits — not better than ${count}. high++ → ${high + 1}.`,
      });

      high++;
    } else {
      steps.push({
        fruits: [...fruits], basket: { ...basket }, low, high, windowEnd, count,
        action: 'too-many',
        description: `${size} fruit types > 2 baskets. Shrink from left until ≤ 2 types.`,
      });

      while (Object.keys(basket).length > K) {
        const oldLow = low;
        const removeFruit = fruits[low];
        const rKey = String(removeFruit);
        const prevCount = basket[rKey];
        basket[rKey]--;

        if (basket[rKey] === 0) {
          delete basket[rKey];
          low++;
          high++;
          windowEnd = high - 1;
          steps.push({
            fruits: [...fruits], basket: { ...basket }, low, high, windowEnd, count,
            action: 'remove',
            removedIdx: oldLow,
            description: `Remove fruit type ${removeFruit} at index ${oldLow} — its count hit 0, so it leaves the basket. Per pseudocode: low++ (→ ${low}) AND high++ (→ ${high}). Distinct types = ${Object.keys(basket).length}.`,
          });
        } else {
          low++;
          steps.push({
            fruits: [...fruits], basket: { ...basket }, low, high, windowEnd, count,
            action: 'shrink',
            removedIdx: oldLow,
            description: `Remove fruit type ${removeFruit} at index ${oldLow} — count ${prevCount} → ${basket[rKey]}. Still in basket (more of this type in window). low++ → ${low}.`,
          });
        }
      }
    }
  }

  windowEnd = high - 1;

  steps.push({
    fruits: [...fruits], basket: { ...basket }, low, high, windowEnd, count,
    action: 'end',
    description: `Done! Maximum fruits collected in 2 baskets = ${count}.`,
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

// Distinct colors per fruit type for visual differentiation
const fruitPalette: Record<string, string> = {
  '1': 'bg-red-600',
  '2': 'bg-amber-500',
  '3': 'bg-lime-600',
  '4': 'bg-teal-600',
  '5': 'bg-indigo-600',
  '6': 'bg-pink-600',
  '7': 'bg-cyan-600',
  '8': 'bg-violet-600',
  '9': 'bg-yellow-600',
  '0': 'bg-fuchsia-600',
};

function getFruitColor(type: number): string {
  return fruitPalette[String(type)] || 'bg-gray-600';
}

export default function FruitIntoBasketsVisualizer() {
  const [inputArray, setInputArray] = useState('1, 2, 1, 2, 3');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [delay, setDelay] = useState(1000);
  const timerRef = useRef<number | null>(null);

  const parsedArray = useMemo(
    () =>
      inputArray
        .split(',')
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => !isNaN(n)),
    [inputArray]
  );

  const steps = useMemo(
    () => generateSteps(parsedArray),
    [parsedArray]
  );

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
    const len = 6 + Math.floor(Math.random() * 5);
    const arr = Array.from(
      { length: len },
      () => Math.floor(Math.random() * 4) + 1
    );
    setInputArray(arr.join(', '));
  };

  const handleExample = () => setInputArray('1, 2, 1, 2, 3');
  const handleSimple = () => setInputArray('1, 2, 3, 2, 2');

  if (!step) {
    return (
      <div>
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-50">
              <label className="block text-sm text-gray-400 mb-1">
                Fruits array (comma separated, integer fruit types)
              </label>
              <input
                type="text"
                value={inputArray}
                onChange={(e) => setInputArray(e.target.value)}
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
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          Fruits array valid numbers hona chahiye.
        </div>
      </div>
    );
  }

  const n = step.fruits.length;
  const size = Object.keys(step.basket).length;
  const sizeOk = size <= K;

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-50">
            <label className="block text-sm text-gray-400 mb-1">
              Fruits array (comma separated)
            </label>
            <input
              type="text"
              value={inputArray}
              onChange={(e) => setInputArray(e.target.value)}
              className="w-full bg-gray-700 rounded px-3 py-2 text-white font-mono"
            />
          </div>
          <div className="px-4 py-2 bg-gray-700 rounded text-sm">
            <span className="text-gray-400">k = </span>
            <span className="text-yellow-400 font-bold">2</span>
            <span className="text-gray-500"> (fixed — 2 baskets)</span>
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

      {/* Fruits Visualization */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold flex justify-between items-center flex-wrap gap-2">
          <span>Fruits (each number = fruit type)</span>
          {step.windowEnd >= step.low && step.windowEnd >= 0 && (
            <span className="text-blue-400 normal-case text-xs font-normal">
              Window: [{step.low}..{step.windowEnd}]
            </span>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {step.fruits.map((fruit, idx) => {
            const inWindow = idx >= step.low && idx <= step.windowEnd;
            const isJustAdded = step.highlightIdx === idx;
            const isRemoved = step.removedIdx === idx;

            // Fruit-type color when in window, gray otherwise
            const fruitBg = getFruitColor(fruit);

            let bg = 'bg-gray-700';
            let ring = '';

            if (isRemoved) {
              bg = 'bg-orange-600';
              ring = 'ring-2 ring-orange-400';
            } else if (isJustAdded) {
              bg = fruitBg;
              ring = 'ring-2 ring-white';
            } else if (inWindow) {
              bg = fruitBg;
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
                  {fruit}
                </div>
                <div className="text-xs text-gray-400 mt-1">{idx}</div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-6">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-white inline-block" />
            Just added (ring)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-orange-600 inline-block" />
            Removed / leaving basket
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-gray-700 inline-block" />
            Outside window
          </span>
        </div>
      </div>

      {/* Basket display */}
      <div className="bg-gray-800 rounded-lg p-6 mb-4">
        <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
          <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">
            Baskets (fruit type → count)
          </div>
          <div className="text-lg">
            <span className="text-gray-400">baskets used = </span>
            <span
              className={`font-bold ${
                sizeOk ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {size}
            </span>
            <span className="text-gray-500"> / </span>
            <span className="text-yellow-400 font-bold">{K}</span>
          </div>
        </div>
        {size === 0 ? (
          <div className="text-gray-500 text-sm italic">No baskets in use</div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {Object.entries(step.basket).map(([type, cnt]) => (
              <div
                key={type}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all ${getFruitColor(
                  parseInt(type, 10)
                )} border border-white/20`}
              >
                <span className="font-bold text-white text-lg">
                  type {type}
                </span>
                <span className="text-white/70">×</span>
                <span className="font-bold text-white text-lg">{cnt}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats Panel */}
      <div className="bg-linear-to-r from-red-600/10 via-amber-600/10 to-green-600/10 border border-amber-500/30 rounded-lg p-4 mb-6">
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
              baskets
            </div>
            <div className="text-xl font-bold">
              <span className={sizeOk ? 'text-green-400' : 'text-red-400'}>
                {size}
              </span>
              <span className="text-gray-500"> / </span>
              <span className="text-yellow-400">{K}</span>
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
        <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION totalFruit(fruits):
    len = LENGTH(fruits)
    k = 2
    count = 0
    uniqueCount = EMPTY_MAP()        // fruitType -> frequency
    low = 0
    high = 0

    WHILE high < len:
        addFruit = fruits[high]
        INCREMENT uniqueCount[addFruit] BY 1

        IF SIZE(uniqueCount) <= k:
            basketSize = (high - low) + 1
            IF count < basketSize:
                count = basketSize
            high = high + 1

        WHILE SIZE(uniqueCount) > k:
            removeFruit = fruits[low]
            DECREMENT uniqueCount[removeFruit] BY 1

            IF uniqueCount[removeFruit] == 0:
                REMOVE removeFruit FROM uniqueCount
                high = high + 1

            low = low + 1

    RETURN count`}</pre>
      </div>
    </div>
  );
}