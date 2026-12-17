import { useState, useMemo, useEffect, useRef } from 'react';

interface Step {
  arr: number[];
  i: number;
  left: number;
  right: number;
  sum: number | null;
  diff: number | null;
  minDiff: number;
  result: number;
  target: number;
  action:
    | 'sort'
    | 'inner-init'
    | 'check'
    | 'update-best'
    | 'exact-match'
    | 'move-left'
    | 'move-right'
    | 'end';
  description: string;
}

function generateSteps(inputArr: number[], target: number): Step[] {
  const steps: Step[] = [];
  const arr = [...inputArr].sort((a, b) => a - b);
  const n = arr.length;

  let minDiff = Infinity;
  let result = -Infinity;

  if (n < 3) {
    steps.push({
      arr: [...arr],
      i: -1,
      left: -1,
      right: -1,
      sum: null,
      diff: null,
      minDiff,
      result,
      target,
      action: 'end',
      description: 'Array has fewer than 3 elements — no triplet possible.',
    });
    return steps;
  }

  steps.push({
    arr: [...arr],
    i: -1,
    left: -1,
    right: -1,
    sum: null,
    diff: null,
    minDiff,
    result,
    target,
    action: 'sort',
    description: `Array sorted ascending: [${arr.join(', ')}] | Target = ${target}`,
  });

  for (let i = 0; i <= n - 3; i++) {
    let left = i + 1;
    let right = n - 1;

    steps.push({
      arr: [...arr],
      i,
      left,
      right,
      sum: null,
      diff: null,
      minDiff,
      result,
      target,
      action: 'inner-init',
      description: `Fix arr[${i}] = ${arr[i]}. left = ${left}, right = ${right}`,
    });

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];
      const diff = Math.abs(sum - target);

      // Early return on exact match (per pseudocode)
      if (sum === target) {
        minDiff = 0;
        result = sum;
        steps.push({
          arr: [...arr],
          i,
          left,
          right,
          sum,
          diff: 0,
          minDiff,
          result,
          target,
          action: 'exact-match',
          description: `sum = ${arr[i]} + ${arr[left]} + ${arr[right]} = ${sum} == target (${target}) — exact match! Return ${sum} immediately.`,
        });
        return steps;
      }

      const willUpdate = minDiff > diff;
      const diffStatus = willUpdate
        ? minDiff === Infinity
          ? 'first computation — sets min_diff'
          : `beats current min_diff (${minDiff})`
        : `not smaller than current min_diff (${minDiff})`;

      steps.push({
        arr: [...arr],
        i,
        left,
        right,
        sum,
        diff,
        minDiff,
        result,
        target,
        action: 'check',
        description: `sum = ${sum} | diff = |${sum} - ${target}| = ${diff} — ${diffStatus}`,
      });

      if (willUpdate) {
        minDiff = diff;
        result = sum;
        steps.push({
          arr: [...arr],
          i,
          left,
          right,
          sum,
          diff,
          minDiff,
          result,
          target,
          action: 'update-best',
          description: `New best! min_diff = ${diff}, result = ${sum}`,
        });
      }

      if (sum > target) {
        right--;
        steps.push({
          arr: [...arr],
          i,
          left,
          right,
          sum,
          diff,
          minDiff,
          result,
          target,
          action: 'move-right',
          description: `sum (${sum}) > target (${target}) → move right pointer left → right = ${right}`,
        });
      } else {
        left++;
        steps.push({
          arr: [...arr],
          i,
          left,
          right,
          sum,
          diff,
          minDiff,
          result,
          target,
          action: 'move-left',
          description: `sum (${sum}) < target (${target}) → move left pointer right → left = ${left}`,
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
    diff: null,
    minDiff,
    result,
    target,
    action: 'end',
    description: `Done! Closest sum to target (${target}) is ${result} (diff = ${minDiff}).`,
  });

  return steps;
}

const actionColors: Record<Step['action'], string> = {
  sort: 'bg-gray-500',
  'inner-init': 'bg-blue-500',
  check: 'bg-yellow-500',
  'update-best': 'bg-green-500',
  'exact-match': 'bg-emerald-500',
  'move-left': 'bg-blue-500',
  'move-right': 'bg-red-500',
  end: 'bg-green-700',
};

export default function ThreeSumClosestVisualizer() {
  const [inputArray, setInputArray] = useState('-1, 2, 1, -4');
  const [targetInput, setTargetInput] = useState('1');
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
    if (parsedArray.length < 3 || isNaN(parsedTarget)) return [];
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
    const len = 4 + Math.floor(Math.random() * 3);
    const raw = Array.from(
      { length: len },
      () => Math.floor(Math.random() * 15) - 5
    );
    setInputArray(raw.join(', '));
    setTargetInput(String(Math.floor(Math.random() * 10) - 3));
  };

  const handleExample = () => {
    setInputArray('-1, 2, 1, -4');
    setTargetInput('1');
  };

  const n = step ? step.arr.length : 0;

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
          <div className="w-32">
            <label className="block text-sm text-gray-400 mb-1">Target</label>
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
        </div>
      </div>

      {steps.length === 0 || !step ? (
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          Array me kam se kam 3 elements chahiye aur target valid number hona
          chahiye.
        </div>
      ) : (
        <>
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

                const isEliminated =
                  validI &&
                  validLeft &&
                  validRight &&
                  ((idx > step.i && idx < step.left) || idx > step.right);

                const isBestHighlight =
                  (step.action === 'update-best' ||
                    step.action === 'exact-match') &&
                  (isI || isLeft || isRight);

                let bg = 'bg-gray-700';
                if (isBestHighlight) bg = 'bg-green-500';
                else if (isI) bg = 'bg-purple-500';
                else if (isLeft) bg = 'bg-blue-500';
                else if (isRight) bg = 'bg-red-500';
                else if (isEliminated) bg = 'bg-gray-700 opacity-30';

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 text-sm font-bold mb-1 flex gap-2">
                      {isI && !isBestHighlight && (
                        <span className="text-purple-400">i</span>
                      )}
                      {isLeft && !isBestHighlight && (
                        <span className="text-blue-400">L</span>
                      )}
                      {isRight && !isBestHighlight && (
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
              step.i < n &&
              step.left >= 0 &&
              step.left < n &&
              step.right >= 0 &&
              step.right < n && (
                <div className="mt-6 text-center">
                  <div className="flex items-center justify-center gap-2 text-2xl font-bold mb-2">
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
                        step.sum === step.target
                          ? 'text-green-400'
                          : 'text-yellow-400'
                      }
                    >
                      {step.sum}
                    </span>
                  </div>
                  {step.diff !== null && (
                    <div className="flex items-center justify-center gap-2 text-lg">
                      <span className="text-gray-400">|sum - target| =</span>
                      <span className="text-gray-300">
                        |{step.sum} - {step.target}|
                      </span>
                      <span className="text-gray-400">=</span>
                      <span
                        className={`font-bold ${
                          step.diff === 0
                            ? 'text-green-400'
                            : 'text-yellow-300'
                        }`}
                      >
                        {step.diff}
                      </span>
                    </div>
                  )}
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
                Best triplet
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-gray-700 opacity-40 inline-block" />
                Eliminated
              </span>
            </div>
          </div>

          {/* Best Tracking Panel */}
          <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-green-600/10 border border-blue-500/30 rounded-lg p-4 mb-6">
            <div className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3 text-center">
              Best Tracking
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                  Target
                </div>
                <div className="text-2xl font-bold text-yellow-400">
                  {step.target}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                  min_diff
                </div>
                <div className="text-2xl font-bold text-blue-400">
                  {Number.isFinite(step.minDiff) ? step.minDiff : '∞'}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                  Result
                </div>
                <div className="text-2xl font-bold text-green-400">
                  {Number.isFinite(step.result) ? step.result : '—'}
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
            <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION threeSumClosest(nums, target):
    SORT nums in ascending order
    min_diff = +INFINITY
    result = -INFINITY

    FOR i FROM 0 TO length(nums) - 3:
        left = i + 1
        right = length(nums) - 1

        WHILE left < right:
            sum = nums[i] + nums[left] + nums[right]
            diff = ABSOLUTE_VALUE(sum - target)

            IF min_diff > diff:
                min_diff = diff
                result = sum

            IF sum == target:
                RETURN sum
            ELSE IF sum > target:
                right = right - 1
            ELSE:
                left = left + 1

    RETURN result`}</pre>
          </div>
        </>
      )}
    </div>
  );
}