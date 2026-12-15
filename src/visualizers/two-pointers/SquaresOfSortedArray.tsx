import { useState, useMemo, useEffect, useRef } from 'react';

interface Step {
  nums: number[];
  result: (number | null)[];
  left: number;
  right: number;
  pos: number;
  leftSq: number | null;
  rightSq: number | null;
  action: 'init' | 'check' | 'place-left' | 'place-right' | 'end';
  description: string;
  placedPos?: number;
}

function generateSteps(inputArr: number[]): Step[] {
  const steps: Step[] = [];
  const n = inputArr.length;
  const nums = [...inputArr];
  const result: (number | null)[] = Array(n).fill(null);

  if (n === 0) {
    steps.push({
      nums: [],
      result: [],
      left: -1,
      right: -1,
      pos: -1,
      leftSq: null,
      rightSq: null,
      action: 'end',
      description: 'Array empty hai, empty result return karo',
    });
    return steps;
  }

  let left = 0;
  let right = n - 1;
  let pos = n - 1;

  steps.push({
    nums: [...nums],
    result: [...result],
    left,
    right,
    pos,
    leftSq: null,
    rightSq: null,
    action: 'init',
    description: `Initialize: left = 0, right = ${right}, pos = ${pos} (result fill from right to left)`,
  });

  while (left <= right) {
    const leftSq = nums[left] * nums[left];
    const rightSq = nums[right] * nums[right];

    steps.push({
      nums: [...nums],
      result: [...result],
      left,
      right,
      pos,
      leftSq,
      rightSq,
      action: 'check',
      description: `Compare: leftSq = (${nums[left]})² = ${leftSq} vs rightSq = (${nums[right]})² = ${rightSq}`,
    });

    if (leftSq > rightSq) {
      result[pos] = leftSq;
      steps.push({
        nums: [...nums],
        result: [...result],
        left,
        right,
        pos,
        leftSq,
        rightSq,
        action: 'place-left',
        description: `leftSq (${leftSq}) bada hai → result[${pos}] = ${leftSq}, left++`,
        placedPos: pos,
      });
      left++;
    } else {
      result[pos] = rightSq;
      steps.push({
        nums: [...nums],
        result: [...result],
        left,
        right,
        pos,
        leftSq,
        rightSq,
        action: 'place-right',
        description: `rightSq (${rightSq}) bada ya barabar hai → result[${pos}] = ${rightSq}, right--`,
        placedPos: pos,
      });
      right--;
    }

    pos--;
  }

  steps.push({
    nums: [...nums],
    result: [...result],
    left,
    right,
    pos,
    leftSq: null,
    rightSq: null,
    action: 'end',
    description: `Done! Sorted squared array: [${result.join(', ')}]`,
  });

  return steps;
}

const actionColors: Record<Step['action'], string> = {
  init: 'bg-blue-500',
  check: 'bg-yellow-500',
  'place-left': 'bg-amber-500',
  'place-right': 'bg-amber-500',
  end: 'bg-green-500',
};

export default function SquaresOfSortedArrayVisualizer() {
  const [inputArray, setInputArray] = useState('-4, -1, 0, 3, 10');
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

  const isSorted = useMemo(
    () => parsedArray.every((v, idx) => idx === 0 || parsedArray[idx - 1] <= v),
    [parsedArray]
  );

  const steps = useMemo(() => generateSteps(parsedArray), [parsedArray]);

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
    const len = 5 + Math.floor(Math.random() * 3);
    const raw = Array.from(
      { length: len },
      () => Math.floor(Math.random() * 21) - 10
    );
    const sorted = raw.sort((a, b) => a - b);
    setInputArray(sorted.join(', '));
  };

  if (!step) return null;

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-50">
            <label className="block text-sm text-gray-400 mb-1">
              Sorted Array (comma separated, negatives allowed)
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
            Random Sorted
          </button>
        </div>
        {!isSorted && (
          <div className="mt-3 text-sm text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 rounded px-3 py-2">
            ⚠️ Input sorted nahi hai. Is algorithm ko sorted array chahiye.
          </div>
        )}
      </div>

      {steps.length === 0 ? (
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          Array invalid hai.
        </div>
      ) : (
        <>
          {/* Original Array Visualization */}
          <div className="bg-gray-800 rounded-lg p-6 mb-4">
            <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold">
              Input Array (nums)
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {step.nums.map((val, idx) => {
                const isLeft = idx === step.left;
                const isRight = idx === step.right;
                // const isDone =
                  step.left > step.right &&
                  (idx < step.left || idx > step.right);
                const isActive =
                  step.left <= step.right &&
                  idx >= step.left &&
                  idx <= step.right;

                let bg = 'bg-gray-700';
                if (step.action === 'end') bg = 'bg-gray-700 opacity-40';
                else if (isLeft && isRight) bg = 'bg-yellow-500';
                else if (isLeft) bg = 'bg-blue-500';
                else if (isRight) bg = 'bg-red-500';
                else if (step.left > step.right) bg = 'bg-gray-700 opacity-30';
                else if (!isActive) bg = 'bg-gray-700 opacity-30';

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 text-sm font-bold mb-1 flex gap-2">
                      {isLeft && step.left <= step.right && (
                        <span className="text-blue-400">L</span>
                      )}
                      {isRight && step.left <= step.right && (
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

            {/* Squares comparison */}
            {(step.action === 'check' ||
              step.action === 'place-left' ||
              step.action === 'place-right') &&
              step.leftSq !== null &&
              step.rightSq !== null && (
                <div className="flex justify-center gap-8 mt-6 text-lg">
                  <div>
                    <span className="text-gray-400">leftSq: </span>
                    <span className="font-bold text-blue-400">
                      {step.leftSq}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">rightSq: </span>
                    <span className="font-bold text-red-400">
                      {step.rightSq}
                    </span>
                  </div>
                </div>
              )}
          </div>

          {/* Result Array Visualization */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold">
              Result Array (fills from right to left)
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {step.result.map((val, idx) => {
                const isPos = idx === step.pos && step.pos >= 0;
                const isPlaced = step.placedPos === idx;
                const isFilled = val !== null;

                let bg = 'bg-gray-700';
                let content: React.ReactNode = '·';

                if (isPlaced) {
                  bg = 'bg-amber-500';
                  content = val;
                } else if (isFilled && step.action === 'end') {
                  bg = 'bg-green-500';
                  content = val;
                } else if (isFilled) {
                  bg = 'bg-green-600';
                  content = val;
                } else if (isPos) {
                  bg = 'bg-purple-500';
                  content = '?';
                }

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 text-sm font-bold mb-1">
                      {isPos && step.action !== 'end' && (
                        <span className="text-purple-400">pos</span>
                      )}
                    </div>
                    <div
                      className={`w-14 h-14 rounded flex items-center justify-center font-bold text-lg transition-all duration-300 ${bg} ${
                        !isFilled && !isPos ? 'opacity-50' : ''
                      }`}
                    >
                      {content}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{idx}</div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-6">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-blue-500 inline-block" />
                Left pointer
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-red-500 inline-block" />
                Right pointer
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-purple-500 inline-block" />
                pos (next write)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-amber-500 inline-block" />
                Just placed
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-green-500 inline-block" />
                Final result
              </span>
            </div>
          </div>

          {/* Step Info */}
          <div className="bg-gray-800 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`px-3 py-1 rounded text-sm font-bold text-white ${actionColors[step.action]}`}
              >
                {step.action}
              </span>
              <span className="text-sm text-gray-400">
                Step {currentStep + 1} / {steps.length}
              </span>
              <span className="text-sm text-gray-400 ml-auto">
                {step.action !== 'end' &&
                  `left = ${step.left}, right = ${step.right}, pos = ${step.pos}`}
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
            <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION sortedSquares(nums):
    n = LENGTH(nums)
    result = NEW ARRAY of size n

    left = 0
    right = n - 1
    pos = n - 1

    WHILE left <= right:
        leftSq = nums[left] * nums[left]
        rightSq = nums[right] * nums[right]

        IF leftSq > rightSq:
            result[pos] = leftSq
            left = left + 1
        ELSE:
            result[pos] = rightSq
            right = right - 1

        pos = pos - 1

    RETURN result
END FUNCTION`}</pre>
          </div>
        </>
      )}
    </div>
  );
}