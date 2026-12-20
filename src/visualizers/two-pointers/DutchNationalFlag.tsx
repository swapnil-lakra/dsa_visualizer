import { useState, useMemo, useEffect, useRef } from 'react';

interface Step {
  nums: number[];
  low: number;
  mid: number;
  high: number;
  action:
    | 'init'
    | 'check'
    | 'swap-left'
    | 'no-swap-left'
    | 'advance'
    | 'swap-right'
    | 'no-swap-right'
    | 'end';
  description: string;
  swapA?: number;
  swapB?: number;
}

function generateSteps(inputNums: number[]): Step[] {
  const steps: Step[] = [];
  const nums = [...inputNums];
  const n = nums.length;

  let low = -1;
  let high = n;
  let mid = 0;

  steps.push({
    nums: [...nums],
    low,
    mid,
    high,
    action: 'init',
    description: `Initialize: low = -1, mid = 0, high = ${n}. All elements start in the unknown region.`,
  });

  while (mid < high) {
    const val = nums[mid];

    steps.push({
      nums: [...nums],
      low,
      mid,
      high,
      action: 'check',
      description: `Inspect nums[${mid}] = ${val}`,
    });

    if (val === 0) {
      if (nums[low + 1] === 0) {
        const pos = low + 1;
        low++;
        mid++;
        steps.push({
          nums: [...nums],
          low,
          mid,
          high,
          action: 'no-swap-left',
          description: `nums[${pos}] is already 0 — no swap needed. Expand 0s region. low = ${low}, mid = ${mid}`,
        });
      } else {
        const a = low + 1;
        const b = mid;
        const valA = nums[a];
        const valB = nums[b];
        [nums[a], nums[b]] = [nums[b], nums[a]];
        low++;
        mid++;
        steps.push({
          nums: [...nums],
          low,
          mid,
          high,
          action: 'swap-left',
          swapA: a,
          swapB: b,
          description: `Swap nums[${a}] (${valA}) ↔ nums[${b}] (${valB}) — 0 moved to 0s region. low = ${low}, mid = ${mid}`,
        });
      }
    } else if (val === 1) {
      const inspectedPos = mid;
      mid++;
      steps.push({
        nums: [...nums],
        low,
        mid,
        high,
        action: 'advance',
        description: `nums[${inspectedPos}] = 1 — already in correct middle position. Advance mid = ${mid}`,
      });
    } else {
      if (nums[high - 1] === 2) {
        const pos = high - 1;
        high--;
        steps.push({
          nums: [...nums],
          low,
          mid,
          high,
          action: 'no-swap-right',
          description: `nums[${pos}] is already 2 — no swap needed. Expand 2s region from right. high = ${high}`,
        });
      } else {
        const a = high - 1;
        const b = mid;
        const valA = nums[a];
        const valB = nums[b];
        [nums[a], nums[b]] = [nums[b], nums[a]];
        high--;
        steps.push({
          nums: [...nums],
          low,
          mid,
          high,
          action: 'swap-right',
          swapA: a,
          swapB: b,
          description: `Swap nums[${a}] (${valA}) ↔ nums[${b}] (${valB}) — 2 moved to 2s region. high = ${high}`,
        });
      }
    }
  }

  steps.push({
    nums: [...nums],
    low,
    mid,
    high,
    action: 'end',
    description: `Done! Sorted: [${nums.join(', ')}]`,
  });

  return steps;
}

const actionColors: Record<Step['action'], string> = {
  init: 'bg-blue-500',
  check: 'bg-purple-500',
  'swap-left': 'bg-yellow-500',
  'no-swap-left': 'bg-green-600',
  advance: 'bg-gray-500',
  'swap-right': 'bg-yellow-500',
  'no-swap-right': 'bg-red-600',
  end: 'bg-green-700',
};

export default function DutchNationalFlagVisualizer() {
  const [inputArray, setInputArray] = useState('2, 0, 2, 1, 1, 0');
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

  const isValid = useMemo(
    () => parsedArray.every((n) => n === 0 || n === 1 || n === 2),
    [parsedArray]
  );

  const steps = useMemo(() => {
    if (!isValid) return [];
    return generateSteps(parsedArray);
  }, [parsedArray, isValid]);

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
    const len = 5 + Math.floor(Math.random() * 4);
    const arr = Array.from({ length: len }, () =>
      Math.floor(Math.random() * 3)
    );
    setInputArray(arr.join(', '));
  };

  const handleExample = () => setInputArray('2, 0, 2, 1, 1, 0');

  const n = step ? step.nums.length : 0;

  const getCellStyle = (idx: number): { bg: string; ring: string } => {
    if (!step) return { bg: 'bg-gray-700', ring: '' };

    let bg = 'bg-gray-700';

    // Region coloring by invariant
    if (idx <= step.low) bg = 'bg-green-600';
    else if (idx < step.mid) bg = 'bg-blue-600';
    else if (idx >= step.high) bg = 'bg-red-600';

    let ring = '';

    if (step.action === 'check' && idx === step.mid) {
      ring = 'ring-4 ring-purple-400 ring-offset-2 ring-offset-gray-800';
    } else if (
      (step.action === 'swap-left' || step.action === 'swap-right') &&
      (idx === step.swapA || idx === step.swapB)
    ) {
      ring = 'ring-4 ring-yellow-400 ring-offset-2 ring-offset-gray-800';
    } else if (step.action === 'no-swap-left' && idx === step.low) {
      ring = 'ring-4 ring-green-300 ring-offset-2 ring-offset-gray-800';
    } else if (step.action === 'no-swap-right' && idx === step.high) {
      ring = 'ring-4 ring-red-300 ring-offset-2 ring-offset-gray-800';
    }

    return { bg, ring };
  };

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-50">
            <label className="block text-sm text-gray-400 mb-1">
              Array of 0s, 1s, 2s (comma separated)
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
        {!isValid && (
          <div className="mt-3 text-sm text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 rounded px-3 py-2">
            ⚠️ Sirf 0, 1, aur 2 allowed hain iss algorithm me.
          </div>
        )}
      </div>

      {steps.length === 0 || !step ? (
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          Array invalid hai. Sirf 0, 1, 2 daalo.
        </div>
      ) : (
        <>
          {/* Array Visualization */}
          <div className="bg-gray-800 rounded-lg p-6 mb-4">
            <div className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold">
              Array (regions colored by invariant)
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {step.nums.map((val, idx) => {
                const { bg, ring } = getCellStyle(idx);

                const showLow = step.low >= 0 && idx === step.low;
                const showMid =
                  step.mid >= 0 && step.mid < n && idx === step.mid;
                const showHigh = step.high < n && idx === step.high;

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 text-xs font-bold mb-1 flex gap-1">
                      {showLow && (
                        <span className="text-green-400">low</span>
                      )}
                      {showMid && (
                        <span className="text-purple-400">mid</span>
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

            {/* Pointers summary */}
            <div className="flex justify-center gap-6 mt-6 text-sm">
              <div>
                <span className="text-green-400 font-bold">low</span>
                <span className="text-gray-400"> = </span>
                <span className="text-green-400 font-mono">{step.low}</span>
              </div>
              <div>
                <span className="text-purple-400 font-bold">mid</span>
                <span className="text-gray-400"> = </span>
                <span className="text-purple-400 font-mono">{step.mid}</span>
              </div>
              <div>
                <span className="text-red-400 font-bold">high</span>
                <span className="text-gray-400"> = </span>
                <span className="text-red-400 font-mono">{step.high}</span>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-6">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-green-600 inline-block" />
                0s region (final)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
                1s region (final)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-gray-700 inline-block" />
                Unknown
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-red-600 inline-block" />
                2s region (final)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-purple-500 inline-block" />
                Inspecting
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-yellow-500 inline-block" />
                Just swapped
              </span>
            </div>
          </div>

          {/* Region breakdown */}
          <div className="bg-linear-to-r from-green-600/10 via-blue-600/10 to-red-600/10 border border-gray-700 rounded-lg p-4 mb-6">
            <div className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3 text-center">
              Invariant Regions
            </div>
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div>
                <div className="text-green-400 font-bold mb-1">0s</div>
                <div className="text-gray-400 font-mono">
                  [0 .. {step.low}]
                </div>
              </div>
              <div>
                <div className="text-blue-400 font-bold mb-1">1s</div>
                <div className="text-gray-400 font-mono">
                  [{step.low + 1} .. {step.mid - 1}]
                </div>
              </div>
              <div>
                <div className="text-red-400 font-bold mb-1">2s</div>
                <div className="text-gray-400 font-mono">
                  [{step.high} .. {n - 1}]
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
            <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION sortColors(nums):
    low = -1
    high = LENGTH(nums)
    mid = 0

    WHILE mid < high:
        IF nums[mid] == 0:
            IF nums[low + 1] == 0:
                low = low + 1
                mid = mid + 1
            ELSE:
                SWAP(nums[low + 1], nums[mid])
                low = low + 1
                mid = mid + 1

        ELSE IF nums[mid] == 1:
            mid = mid + 1

        ELSE:   // nums[mid] == 2
            IF nums[high - 1] == 2:
                high = high - 1
            ELSE:
                SWAP(nums[high - 1], nums[mid])
                high = high - 1
END FUNCTION`}</pre>
          </div>
        </>
      )}
    </div>
  );
}