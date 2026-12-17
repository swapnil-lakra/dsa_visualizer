import { useState, useMemo, useEffect, useRef } from 'react';

interface Step {
  arr: number[];
  i: number;
  left: number;
  right: number;
  sum: number | null;
  triplets: number[][];
  action:
    | 'sort'
    | 'outer-skip'
    | 'inner-init'
    | 'check'
    | 'found'
    | 'advance'
    | 'move-left'
    | 'move-right'
    | 'end';
  description: string;
}

function generateSteps(inputArr: number[]): Step[] {
  const steps: Step[] = [];
  const arr = [...inputArr].sort((a, b) => a - b);
  const n = arr.length;
  const triplets: number[][] = [];

  if (n < 3) {
    steps.push({
      arr: [...arr],
      i: -1,
      left: -1,
      right: -1,
      sum: null,
      triplets: [],
      action: 'end',
      description: 'Array has fewer than 3 elements — no triplets possible.',
    });
    return steps;
  }

  steps.push({
    arr: [...arr],
    i: -1,
    left: -1,
    right: -1,
    sum: null,
    triplets: [],
    action: 'sort',
    description: `Array sorted ascending: [${arr.join(', ')}]`,
  });

  for (let i = 0; i <= n - 3; i++) {
    // Skip duplicate i
    if (i > 0 && arr[i] === arr[i - 1]) {
      steps.push({
        arr: [...arr],
        i,
        left: -1,
        right: -1,
        sum: null,
        triplets: triplets.map((t) => [...t]),
        action: 'outer-skip',
        description: `arr[${i}] = ${arr[i]} same as arr[${
          i - 1
        }] = ${arr[i - 1]} — skip this i to avoid duplicate triplets`,
      });
      continue;
    }

    let left = i + 1;
    let right = n - 1;

    steps.push({
      arr: [...arr],
      i,
      left,
      right,
      sum: null,
      triplets: triplets.map((t) => [...t]),
      action: 'inner-init',
      description: `Fix arr[${i}] = ${arr[i]}. Initialize left = ${left}, right = ${right}`,
    });

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      steps.push({
        arr: [...arr],
        i,
        left,
        right,
        sum,
        triplets: triplets.map((t) => [...t]),
        action: 'check',
        description: `sum = ${arr[i]} + ${arr[left]} + ${arr[right]} = ${sum}`,
      });

      if (sum === 0) {
        const triplet = [arr[i], arr[left], arr[right]];
        triplets.push(triplet);

        steps.push({
          arr: [...arr],
          i,
          left,
          right,
          sum,
          triplets: triplets.map((t) => [...t]),
          action: 'found',
          description: `Triplet found: [${triplet.join(
            ', '
          )}] — total ${triplets.length} triplet${
            triplets.length > 1 ? 's' : ''
          } so far`,
        });

        // Skip duplicates (per pseudocode) then advance both
        const prevLeft = left;
        const prevRight = right;
        while (left < right && arr[left] === arr[left + 1]) left++;
        while (left < right && arr[right] === arr[right - 1]) right--;
        left++;
        right--;

        const skippedLeft = left - prevLeft - 1;
        const skippedRight = prevRight - right - 1;
        const totalSkipped = skippedLeft + skippedRight;

        if (left < right) {
          steps.push({
            arr: [...arr],
            i,
            left,
            right,
            sum: null,
            triplets: triplets.map((t) => [...t]),
            action: 'advance',
            description:
              totalSkipped > 0
                ? `Skipped ${totalSkipped} duplicate${
                    totalSkipped > 1 ? 's' : ''
                  }, advance both pointers → left = ${left}, right = ${right}`
                : `Advance both pointers inward → left = ${left}, right = ${right}`,
          });
        } else {
          steps.push({
            arr: [...arr],
            i,
            left: -1,
            right: -1,
            sum: null,
            triplets: triplets.map((t) => [...t]),
            action: 'advance',
            description: `Skipped duplicates and advanced — pointers crossed, inner loop ends for i = ${i}`,
          });
        }
      } else if (sum > 0) {
        right--;
        steps.push({
          arr: [...arr],
          i,
          left,
          right,
          sum,
          triplets: triplets.map((t) => [...t]),
          action: 'move-right',
          description: `sum = ${sum} > 0 (too large) → move right pointer left → right = ${right}`,
        });
      } else {
        left++;
        steps.push({
          arr: [...arr],
          i,
          left,
          right,
          sum,
          triplets: triplets.map((t) => [...t]),
          action: 'move-left',
          description: `sum = ${sum} < 0 (too small) → move left pointer right → left = ${left}`,
        });
      }
    }
  }

  steps.push({
    arr: [...arr],
    i: -1,
    left: -1,
    right: -1,
    sum: null,
    triplets: triplets.map((t) => [...t]),
    action: 'end',
    description:
      triplets.length > 0
        ? `Done! Found ${triplets.length} triplet${
            triplets.length > 1 ? 's' : ''
          }.`
        : 'Done! No triplet summing to zero exists.',
  });

  return steps;
}

const actionColors: Record<Step['action'], string> = {
  sort: 'bg-gray-500',
  'outer-skip': 'bg-purple-600',
  'inner-init': 'bg-blue-500',
  check: 'bg-yellow-500',
  found: 'bg-green-500',
  advance: 'bg-purple-500',
  'move-left': 'bg-blue-500',
  'move-right': 'bg-red-500',
  end: 'bg-green-600',
};

export default function ThreeSumVisualizer() {
  const [inputArray, setInputArray] = useState('-1, 0, 1, 2, -1, -4');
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

  const steps = useMemo(
    () => (parsedArray.length >= 3 ? generateSteps(parsedArray) : []),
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
  const isLast = currentStep === steps.length - 1;

  const handlePrev = () => setCurrentStep((c) => Math.max(0, c - 1));
  const handleNext = () =>
    setCurrentStep((c) => Math.min(steps.length - 1, c + 1));
  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleRandom = () => {
    const len = 5 + Math.floor(Math.random() * 4);
    const raw = Array.from(
      { length: len },
      () => Math.floor(Math.random() * 9) - 4
    );
    setInputArray(raw.join(', '));
  };

  const handleExample = () => setInputArray('-1, 0, 1, 2, -1, -4');

  if (!step) {
    return (
      <div>
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm text-gray-400 mb-1">
                Array (comma separated, will be sorted internally)
              </label>
              <input
                type="text"
                value={inputArray}
                onChange={(e) => setInputArray(e.target.value)}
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
          Array me kam se kam 3 elements chahiye.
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
              Array (comma separated, sorted internally)
            </label>
            <input
              type="text"
              value={inputArray}
              onChange={(e) => setInputArray(e.target.value)}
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
        <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold">
          Array
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {step.arr.map((val, idx) => {
            const validI = step.i >= 0 && step.i < n;
            const validLeft = step.left >= 0 && step.left < n;
            const validRight = step.right >= 0 && step.right < n;

            const isI = validI && idx === step.i;
            const isLeft = validLeft && idx === step.left;
            const isRight = validRight && idx === step.right;

            // Eliminated from current i's search space
            const isEliminated =
              validI &&
              validLeft &&
              validRight &&
              ((idx > step.i && idx < step.left) || idx > step.right);

            const isFoundHighlight =
              step.action === 'found' && (isI || isLeft || isRight);

            let bg = 'bg-gray-700';
            if (isFoundHighlight) bg = 'bg-green-500';
            else if (isI) bg = 'bg-purple-500';
            else if (isLeft) bg = 'bg-blue-500';
            else if (isRight) bg = 'bg-red-500';
            else if (isEliminated) bg = 'bg-gray-700 opacity-30';

            return (
              <div key={idx} className="flex flex-col items-center">
                <div className="h-6 text-sm font-bold mb-1 flex gap-2">
                  {isI && !isFoundHighlight && (
                    <span className="text-purple-400">i</span>
                  )}
                  {isLeft && !isFoundHighlight && (
                    <span className="text-blue-400">L</span>
                  )}
                  {isRight && !isFoundHighlight && (
                    <span className="text-red-400">R</span>
                  )}
                </div>
                <div
                  className={`w-14 h-14 rounded flex items-center justify-center font-bold text-lg transition-all duration-300 ${bg}`}
                >
                  {val}
                </div>
                <div className="text-xs text-gray-400 mt-1">{idx}</div>
              </div>
            );
          })}
        </div>

        {/* Sum Expression */}
        {step.sum !== null &&
          step.i >= 0 &&
          step.left >= 0 &&
          step.right >= 0 &&
          step.left < n &&
          step.right < n && (
            <div className="flex items-center justify-center gap-2 mt-6 text-2xl font-bold">
              <span className="text-purple-400">
                {step.arr[step.i]}
              </span>
              <span className="text-gray-500">+</span>
              <span className="text-blue-400">
                {step.arr[step.left]}
              </span>
              <span className="text-gray-500">+</span>
              <span className="text-red-400">
                {step.arr[step.right]}
              </span>
              <span className="text-gray-500">=</span>
              <span
                className={
                  step.sum === 0 ? 'text-green-400' : 'text-yellow-400'
                }
              >
                {step.sum}
              </span>
            </div>
          )}

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-6">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-purple-500 inline-block" />
            i (fixed)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-blue-500 inline-block" />
            left
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-red-500 inline-block" />
            right
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-green-500 inline-block" />
            Triplet found
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-gray-700 opacity-40 inline-block" />
            Eliminated
          </span>
        </div>
      </div>

      {/* Found Triplets */}
      {step.triplets.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-6 mb-4">
          <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold flex justify-between items-center">
            <span>Found Triplets</span>
            <span className="text-green-400 normal-case">
              {step.triplets.length} found
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            {step.triplets.map((t, idx) => {
              const isLatest =
                idx === step.triplets.length - 1 &&
                step.action === 'found';
              return (
                <div
                  key={idx}
                  className={`px-4 py-2 rounded-lg font-mono text-lg font-bold transition-all ${
                    isLatest
                      ? 'bg-green-500 text-white scale-105'
                      : 'bg-green-600/30 text-green-400 border border-green-500/30'
                  }`}
                >
                  [{t.join(', ')}]
                </div>
              );
            })}
          </div>
        </div>
      )}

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
          {step.i >= 0 && (
            <span className="text-sm text-gray-400 ml-auto">
              i = {step.i}
              {step.left >= 0 ? `, left = ${step.left}` : ''}
              {step.right >= 0 ? `, right = ${step.right}` : ''}
            </span>
          )}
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
        <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION threeSum(arr):
    SORT arr in ascending order
    INITIALIZE result AS empty list of triplets

    FOR i FROM 0 TO length(arr) - 3:
        // Skip duplicate values for the first element
        IF i > 0 AND arr[i] == arr[i - 1]:
            CONTINUE

        left = i + 1
        right = length(arr) - 1

        WHILE left < right:
            sum = arr[i] + arr[left] + arr[right]

            IF sum == 0:
                ADD triplet [arr[i], arr[left], arr[right]] TO result

                // Skip duplicate values for left and right pointers
                WHILE left < right AND arr[left] == arr[left + 1]:
                    left = left + 1
                WHILE left < right AND arr[right] == arr[right - 1]:
                    right = right - 1

                // Move both pointers inward after recording a valid triplet
                left = left + 1
                right = right - 1

            ELSE IF sum > 0:
                // Sum is too large, decrease it by moving right pointer left
                right = right - 1

            ELSE:
                // Sum is too small, increase it by moving left pointer right
                left = left + 1

    RETURN result`}</pre>
      </div>
    </div>
  );
}