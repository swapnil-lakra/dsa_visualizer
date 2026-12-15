import React, { useState, useMemo, useEffect, useRef } from 'react';

interface Step {
  arr: number[];
  i: number;
  j: number;
  sum: number | null;
  action: 'sort' | 'init' | 'check' | 'move-i' | 'move-j' | 'found' | 'not-found';
  description: string;
}

function generateSteps(inputArr: number[], target: number): Step[] {
  const steps: Step[] = [];
  const arr = [...inputArr].sort((a, b) => a - b);

  steps.push({
    arr: [...arr],
    i: -1,
    j: -1,
    sum: null,
    action: 'sort',
    description: `Array sort kiya: [${arr.join(', ')}]`,
  });

  let i = 0;
  let j = arr.length - 1;

  steps.push({
    arr: [...arr],
    i,
    j,
    sum: null,
    action: 'init',
    description: `Pointers initialize: i = 0 (left), j = ${j} (right)`,
  });

  while (i < j) {
    const sum = arr[i] + arr[j];
    steps.push({
      arr: [...arr],
      i,
      j,
      sum,
      action: 'check',
      description: `Check: arr[${i}] + arr[${j}] = ${arr[i]} + ${arr[j]} = ${sum} | Target = ${target}`,
    });

    if (sum === target) {
      steps.push({
        arr: [...arr],
        i,
        j,
        sum,
        action: 'found',
        description: `Match mila! ${arr[i]} + ${arr[j]} = ${target}`,
      });
      return steps;
    } else if (sum < target) {
      i++;
      steps.push({
        arr: [...arr],
        i,
        j,
        sum,
        action: 'move-i',
        description: `Sum ${sum} < target ${target}, i ko right move karo -> i = ${i}`,
      });
    } else {
      j--;
      steps.push({
        arr: [...arr],
        i,
        j,
        sum,
        action: 'move-j',
        description: `Sum ${sum} > target ${target}, j ko left move karo -> j = ${j}`,
      });
    }
  }

  steps.push({
    arr: [...arr],
    i,
    j,
    sum: null,
    action: 'not-found',
    description: `Pointers cross ho gaye (i=${i}, j=${j}). Koi pair nahi mila.`,
  });

  return steps;
}

const actionColors: Record<Step['action'], string> = {
  sort: 'bg-gray-500',
  init: 'bg-blue-500',
  check: 'bg-yellow-500',
  'move-i': 'bg-purple-500',
  'move-j': 'bg-purple-500',
  found: 'bg-green-500',
  'not-found': 'bg-red-500',
};

export default function TwoSumTwoPointersVisualizer() {
  const [inputArray, setInputArray] = useState('2, 7, 11, 15, 3, 6, 8');
  const [targetInput, setTargetInput] = useState('9');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [delay, setDelay] = useState(800);
  const timerRef = useRef<number | null>(null);

  const steps = useMemo(() => {
    const arr = inputArray
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !isNaN(n));
    const target = parseInt(targetInput, 10);
    if (arr.length < 2 || isNaN(target)) return [];
    return generateSteps(arr, target);
  }, [inputArray, targetInput]);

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
    const len = 6 + Math.floor(Math.random() * 4);
    const arr = Array.from(
      { length: len },
      () => Math.floor(Math.random() * 20) + 1
    );
    setInputArray(arr.join(', '));
    setTargetInput(String(arr[0] + arr[arr.length - 1]));
  };

  return (
    <div>
      {/* Input Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4">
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
          <div className="w-32">
            <label className="block text-sm text-gray-400 mb-1">Target</label>
            <input
              type="number"
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              className="w-full bg-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleRandom}
              className="bg-blue-600 hover:bg-blue-700 rounded px-4 py-2"
            >
              Random
            </button>
          </div>
        </div>
      </div>

      {steps.length === 0 ? (
        <div className="text-center text-red-400 p-8 bg-gray-800 rounded-lg">
          Array ya Target invalid hai. Kam se kam 2 numbers daalo.
        </div>
      ) : (
        <>
          {/* Visualization */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              {step.arr.map((val, idx) => {
                const isI = idx === step.i;
                const isJ = idx === step.j;
                const inRange =
                  step.i >= 0 &&
                  step.j >= 0 &&
                  idx >= step.i &&
                  idx <= step.j;

                let bg = 'bg-gray-700';
                if (step.action === 'found' && (isI || isJ))
                  bg = 'bg-green-500';
                else if (isI && isJ) bg = 'bg-yellow-500';
                else if (isI) bg = 'bg-blue-500';
                else if (isJ) bg = 'bg-red-500';
                else if (!inRange && step.i >= 0 && step.j >= 0)
                  bg = 'bg-gray-700 opacity-40';

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 text-sm font-bold mb-1 flex gap-1">
                      {isI && <span className="text-blue-400">i</span>}
                      {isJ && <span className="text-red-400">j</span>}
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

            <div className="flex justify-center gap-8 mt-6 text-lg">
              <div>
                <span className="text-gray-400">Sum: </span>
                <span className="font-bold text-yellow-400">
                  {step.sum !== null ? step.sum : '-'}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Target: </span>
                <span className="font-bold text-green-400">{targetInput}</span>
              </div>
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
            <pre className="text-sm text-gray-300 bg-gray-900 p-3 rounded overflow-x-auto">{`arr.sort()
i = 0
j = len(arr) - 1

while i < j:
    current_sum = arr[i] + arr[j]
    if current_sum == target:
        return (arr[i], arr[j])
    elif current_sum < target:
        i += 1
    else:
        j -= 1
return None`}</pre>
          </div>
        </>
      )}
    </div>
  );
}