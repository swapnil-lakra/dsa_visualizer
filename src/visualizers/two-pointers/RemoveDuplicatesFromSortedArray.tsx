import React, { useState, useMemo, useEffect, useRef } from 'react';

interface Step {
  arr: number[];
  i: number;
  j: number;
  action: 'init' | 'check' | 'move-i' | 'skip' | 'end';
  description: string;
  writeIndex?: number;
}

function generateSteps(inputArr: number[]): Step[] {
  const steps: Step[] = [];
  const n = inputArr.length;
  const arr = [...inputArr];

  if (n === 0) {
    steps.push({
      arr: [],
      i: -1,
      j: -1,
      action: 'end',
      description: 'Array empty hai, return 0',
    });
    return steps;
  }

  if (n === 1) {
    steps.push({
      arr: [...arr],
      i: 0,
      j: -1,
      action: 'init',
      description: 'Single element array, already unique',
    });
    steps.push({
      arr: [...arr],
      i: 0,
      j: -1,
      action: 'end',
      description: 'Done! Unique count = 1',
    });
    return steps;
  }

  let i = 0;

  steps.push({
    arr: [...arr],
    i,
    j: 1,
    action: 'init',
    description: `Initialize: i = 0 (slow pointer, last unique), j = 1 (fast pointer, scanner)`,
  });

  for (let j = 1; j < n; j++) {
    const same = arr[j] === arr[i];

    steps.push({
      arr: [...arr],
      i,
      j,
      action: 'check',
      description: `arr[${j}]=${arr[j]} vs arr[${i}]=${arr[i]} → ${
        same ? 'equal (duplicate)' : 'different (new unique)'
      }`,
    });

    if (!same) {
      i++;
      arr[i] = arr[j];
      steps.push({
        arr: [...arr],
        i,
        j,
        action: 'move-i',
        description: `New unique! i++ → i=${i}, arr[${i}] = arr[${j}] = ${arr[j]}`,
        writeIndex: i,
      });
    } else {
      steps.push({
        arr: [...arr],
        i,
        j,
        action: 'skip',
        description: `Duplicate mila (arr[${j}] == arr[${i}]), skip karo`,
      });
    }
  }

  steps.push({
    arr: [...arr],
    i,
    j: n - 1,
    action: 'end',
    description: `Done! Unique count = ${i + 1}. Unique portion: arr[0..${i}] = [${arr
      .slice(0, i + 1)
      .join(', ')}]`,
  });

  return steps;
}

const actionColors: Record<Step['action'], string> = {
  init: 'bg-blue-500',
  check: 'bg-yellow-500',
  'move-i': 'bg-amber-500',
  skip: 'bg-gray-500',
  end: 'bg-green-500',
};

function getElementColor(idx: number, step: Step): string {
  if (step.action === 'end') {
    return idx <= step.i ? 'bg-green-500' : 'bg-gray-700 opacity-30';
  }
  if (step.action === 'move-i' && step.writeIndex === idx) return 'bg-amber-500';
  if (idx === step.j) return 'bg-blue-500';
  if (idx === step.i) return 'bg-purple-500';
  if (idx < step.i) return 'bg-green-500';
  if (idx > step.i && idx < step.j) return 'bg-gray-700 opacity-30';
  return 'bg-gray-700';
}

export default function RemoveDuplicatesVisualizer() {
  const [inputArray, setInputArray] = useState('1, 1, 2, 2, 3, 4, 4, 5');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [delay, setDelay] = useState(800);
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
    const len = 7 + Math.floor(Math.random() * 4);
    const raw = Array.from(
      { length: len },
      () => Math.floor(Math.random() * 6) + 1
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
              Sorted Array (comma separated)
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
          {/* Visualization */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              {step.arr.map((val, idx) => {
                const isI = idx === step.i;
                const isJ = idx === step.j;
                const isWrite =
                  step.action === 'move-i' && step.writeIndex === idx;

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 text-sm font-bold mb-1 flex gap-2">
                      {isI && <span className="text-purple-400">i</span>}
                      {isJ && <span className="text-blue-400">j</span>}
                    </div>
                    <div
                      className={`relative w-14 h-14 rounded flex items-center justify-center font-bold text-lg transition-all duration-300 ${getElementColor(
                        idx,
                        step
                      )}`}
                    >
                      {val}
                      {isWrite && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
                      )}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{idx}</div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mt-6">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-green-500 inline-block" />
                Unique portion
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-purple-500 inline-block" />
                i (last unique)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-blue-500 inline-block" />
                j (scanner)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-amber-500 inline-block" />
                Just written
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-gray-700 opacity-40 inline-block" />
                Processed duplicate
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
                i = {step.i}
                {step.j >= 0 ? `, j = ${step.j}` : ''}
              </span>
            </div>
            <p className="text-lg">{step.description}</p>
          </div>

          {/* Result box (only at end) */}
          {step.action === 'end' && step.i >= 0 && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-6">
              <h3 className="text-green-400 font-bold mb-2">Result</h3>
              <div className="flex flex-wrap gap-6 text-lg">
                <div>
                  <span className="text-gray-400">Unique Count: </span>
                  <span className="font-bold text-green-400">{step.i + 1}</span>
                </div>
                <div>
                  <span className="text-gray-400">Unique Elements: </span>
                  <span className="font-bold text-green-400">
                    [{step.arr.slice(0, step.i + 1).join(', ')}]
                  </span>
                </div>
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
            <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`FUNCTION removeDuplicates(arr, n):
    IF n == 0:
        RETURN 0

    i = 0

    FOR j = 1 TO n - 1:
        IF arr[j] != arr[i]:
            i = i + 1
            arr[i] = arr[j]

    RETURN i + 1
END FUNCTION`}</pre>
          </div>
        </>
      )}
    </div>
  );
}