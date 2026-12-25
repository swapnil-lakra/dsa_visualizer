import React from 'react';
import TwoSumTwoPointersVisualizer from '../visualizers/two-pointers/TwoSum';
import RemoveDuplicatesVisualizer from '../visualizers/two-pointers/RemoveDuplicatesFromSortedArray';
import SquaresOfSortedArrayVisualizer from '../visualizers/two-pointers/SquaresOfSortedArray';
import ThreeSumVisualizer from '../visualizers/two-pointers/ThreeSum';
import ThreeSumClosestVisualizer from '../visualizers/two-pointers/ThreeSumClosest';
import TripletsSmallerSumVisualizer from '../visualizers/two-pointers/TripletsSmallerSum';
import DutchNationalFlagVisualizer from '../visualizers/two-pointers/DutchNationalFlag';
import MaxSubarraySumVisualizer from '../visualizers/sliding-window/MaxSubarraySum';
import MinSizeSubarraySumVisualizer from '../visualizers/sliding-window/MinSizeSubarraySum';
import LongestSubstringKUniqueVisualizer from '../visualizers/sliding-window/LongestSubstringKUnique';
import FruitIntoBasketsVisualizer from '../visualizers/sliding-window/FruitIntoBaskets';
import LongestSubstringNoRepeatVisualizer from '../visualizers/sliding-window/LongestSubstringNoRepeat';
import LongestRepeatingCharReplacementVisualizer from '../visualizers/sliding-window/LongestRepeatingCharReplacement';

export interface Algorithm {
  id: string;
  name: string;
  shortDescription: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  component: React.ComponentType;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  algorithms: Algorithm[];
}

export const categories: Category[] = [
  {
    id: 'fundamentals',
    name: 'Fundamentals',
    description:
      'Core DSA concepts every developer should master — time complexity, space complexity, and more. No algorithms here, just notes.',
    icon: '🧠',
    algorithms: [],
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    description:
      'Do pointers use karke array/tree problems ko O(n) time me solve karo. Sorted arrays aur pair-finding ke liye best.',
    icon: '👉',
    algorithms: [
      {
        id: 'two-sum-sorted',
        name: 'Two Sum (Sorted Array)',
        shortDescription:
          'Sorted array me pair dhoondo jinka sum target ke barabar ho. O(n) time, O(1) space.',
        difficulty: 'Easy',
        component: TwoSumTwoPointersVisualizer,
      },
      {
        id: 'remove-duplicates-sorted',
        name: 'Remove Duplicates from Sorted Array',
        shortDescription:
          'Sorted array se duplicates hatao in-place, unique elements ki count return karo. O(n) time, O(1) space.',
        difficulty: 'Easy',
        component: RemoveDuplicatesVisualizer,
      },
      {
        id: 'squares-of-sorted-array',
        name: 'Squares of a Sorted Array',
        shortDescription:
          'Sorted array ke har element ka square karo aur sorted result return karo. Two pointers approach se O(n) me — negative numbers ke square large hote hain, isliye dono ends se compare karte hain.',
        difficulty: 'Easy',
        component: SquaresOfSortedArrayVisualizer,
      },
      {
        id: 'three-sum',
        name: '3Sum (Triplet Sum to Zero)',
        shortDescription:
          'Sorted array me teen numbers dhoondo jinka sum zero ho. Outer loop ek element fix karta hai, inner loop two pointers se pair dhoondta hai. O(n²) time.',
        difficulty: 'Medium',
        component: ThreeSumVisualizer,
      },
      {
        id: 'three-sum-closest',
        name: '3Sum Closest',
        shortDescription:
          'Sorted array me teen numbers dhoondo jinka sum target ke sabse kareeb ho. Outer loop + inner two pointers. min_diff aur best result track karta hai. O(n²) time.',
        difficulty: 'Medium',
        component: ThreeSumClosestVisualizer,
      },
      {
        id: 'triplets-smaller-sum',
        name: 'Triplets with Smaller Sum',
        shortDescription:
          'Sorted array me kitne triplets hain jinka sum target se chota hai — count karo. Batch counting trick: jab sum < target, (right - left) triplets ek saath count ho jaate hain. O(n²) time.',
        difficulty: 'Medium',
        component: TripletsSmallerSumVisualizer,
      },
      {
        id: 'dutch-national-flag',
        name: 'Dutch National Flag (Sort Colors)',
        shortDescription:
          'Array of 0s, 1s, and 2s ko single pass me sort karo. Three pointers (low, mid, high) maintain karte hain — invariant: [0s | 1s | unknown | 2s]. O(n) time, O(1) space.',
        difficulty: 'Medium',
        component: DutchNationalFlagVisualizer,
      },
    ],
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    description:
      'Contiguous subarrays/substrings ko ek fixed ya variable window ke through process karo. O(n) time me — brute force O(n²) ko O(n) banata hai.',
    icon: '🪟',
    algorithms: [
      {
        id: 'max-subarray-size-k',
        name: 'Max Sum Subarray of Size K',
        shortDescription:
          'Array me k consecutive elements ka maximum sum dhoondo. Sliding window technique — pehli window ka sum nikaalo, phir har slide me ek element remove aur ek add karo. O(n) time, O(1) space.',
        difficulty: 'Easy',
        component: MaxSubarraySumVisualizer,
      },
      {
        id: 'min-size-subarray-sum',
        name: 'Minimum Size Subarray Sum',
        shortDescription:
          'Array me sabse chhota subarray dhoondo jiska sum target ke barabar ya usse bada ho. Dynamic sliding window — window shrink aur expand hota hai. O(n) time, O(1) space.',
        difficulty: 'Medium',
        component: MinSizeSubarraySumVisualizer,
      },
      {
        id: 'longest-substring-k-unique',
        name: 'Longest Substring with K Uniques',
        shortDescription:
          'String me sabse lambi substring dhoondo jisme at most k unique characters hon. Dynamic sliding window with a character-frequency map. O(n) time.',
        difficulty: 'Medium',
        component: LongestSubstringKUniqueVisualizer,
      },
      {
        id: 'fruit-into-baskets',
        name: 'Fruit Into Baskets',
        shortDescription:
          'Fruits array me se 2 baskets (2 unique fruit types) me maximum kitne fruits collect kar sakte ho. Special case of Longest Substring with K Uniques — k=2 hardcoded. O(n) time.',
        difficulty: 'Medium',
        component: FruitIntoBasketsVisualizer,
      },
      {
        id: 'longest-substring-no-repeat',
        name: 'Longest Substring Without Repeating Characters',
        shortDescription:
          'String me sabse lambi substring dhoondo jisme koi bhi character repeat na ho. Dynamic sliding window with character-frequency map — all-unique check via size == window length. O(n) time.',
        difficulty: 'Medium',
        component: LongestSubstringNoRepeatVisualizer,
      },
      {
        id: 'longest-repeating-char-replacement',
        name: 'Longest Repeating Character Replacement',
        shortDescription:
          'String me sabse lambi substring dhoondo jisme at most k character replacements se sab characters same ban sakte hain. Window validity: (windowLen − maxFreq) ≤ k. O(n) time.',
        difficulty: 'Medium',
        component: LongestRepeatingCharReplacementVisualizer,
      },
    ],
  },
  // Future categories:
  // {
  //   id: 'sliding-window',
  //   name: 'Sliding Window',
  //   description: '...',
  //   icon: '🪟',
  //   algorithms: [...],
  // },
];

export function findCategory(categoryId: string): Category | undefined {
  return categories.find((c) => c.id === categoryId);
}

export function findAlgorithm(
  categoryId: string,
  algorithmId: string
): { category: Category; algorithm: Algorithm } | undefined {
  const category = findCategory(categoryId);
  if (!category) return undefined;
  const algorithm = category.algorithms.find((a) => a.id === algorithmId);
  if (!algorithm) return undefined;
  return { category, algorithm };
}