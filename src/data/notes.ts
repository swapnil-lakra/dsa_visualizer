export interface NoteSection {
  id: string;
  title: string;
  content: string;
}

export interface NotesEntry {
  categoryId: string;
  algorithmId?: string; // optional — if present, algorithm-specific notes
  title: string;
  lastUpdated: string;
  sections: NoteSection[];
}

export const allNotes: NotesEntry[] = [
  // ============================================================
  // CATEGORY-LEVEL NOTES: Two Pointers pattern
  // ============================================================
  {
    categoryId: 'two-pointers',
    title: 'Two Pointer Algorithm Pattern — Study Notes',
    lastUpdated: '2025-12-15',
    sections: [
      {
        id: 'core-concept',
        title: '1. Core Concept & Intuition',
        content: `The **Two Pointer** technique is a Data Structures & Algorithms (DSA) pattern where two indices (or pointers) traverse an array or linked list concurrently, coordinating with each other to solve a problem efficiently.

### Real-World Analogy (Building Example)

- **1-Pointer Approach** — One person walks from the ground floor up to the 4th floor to pick up an item and walks back down. They climb 4 floors up + 4 floors down = **8 total steps** of work in full time.
- **2-Pointer Approach** — Two people coordinate: one walks up from the ground floor while the other walks down from the 4th floor, meeting in the middle. Each travels 2 floors; the **total work performed remains the same**, but the **time taken is cut in half**.

### Key Takeaway

> Two pointers do **not** reduce the required logical work, but running two pointers simultaneously and in coordination drastically reduces execution time.`,
      },
      {
        id: 'when-to-use',
        title: '2. Decision Flowchart: When to Use Two Pointers?',
        content: `Before attempting to code, use this checklist to identify if a problem can be solved with Two Pointers:

1. **Data Structure** — The input must be an **Array** or a **Linked List**. (99% of Tree, Graph, Stack, Queue, or DP problems do not use Two Pointers).
2. **Sorting Property** — The data is **already sorted**, or sorting the input array helps solve the problem.
3. **Multiple Element Targets** — The problem asks you to find **pairs, triplets, or quadruplets** (e.g., Two Sum, 3-Sum, 4-Sum) rather than a single element.
4. **Operation Keywords** — Look for problem terms like **Merge**, **Remove Duplicates**, or **Rearrange** (e.g., sorting 0s, 1s, and 2s).
5. **Linked List Cycles** — Detecting a cycle or loop in a Linked List (e.g., Fast & Slow Pointers).
6. **Space Constraint** — Explicit instructions stating *"Do not use extra space"* (auxiliary space).

> **Note**: Two Pointers and Sliding Window are distinct patterns and are categorized separately in DSA problem sheets.`,
      },
      {
        id: 'mechanics',
        title: '3. Algorithm Mechanics & Logic (Two Sum II Example)',
        content: `When solving Two Sum on a Sorted Array:

1. **Pointer Initialization** — Place pointer \`i\` at the start index (\`0\`) and pointer \`j\` at the end index (\`n - 1\`).
2. **Loop Condition** — Run a loop while \`i < j\`. Stop execution when the pointers meet or cross each other.
3. **Iterative Decision Tree**:
   - Calculate \`current_sum = arr[i] + arr[j]\`.
   - If \`current_sum == target\` → The pair is found; return the values or indices.
   - If \`current_sum < target\` → The sum is too small. Increment \`i++\` (move left pointer right) to increase the sum.
   - If \`current_sum > target\` → The sum is too large. Decrement \`j--\` (move right pointer left) to decrease the sum.`,
      },
      {
        id: 'pseudocode',
        title: '4. Pseudocode',
        content: `\`\`\`python
def two_sum_two_pointers(arr, target):
    # Step 1: Sort the array if returning values
    arr.sort()

    # Step 2: Initialize opposite-end pointers
    i = 0
    j = len(arr) - 1

    # Step 3: Iterate while pointers do not cross
    while i < j:
        current_sum = arr[i] + arr[j]

        if current_sum == target:
            return (arr[i], arr[j])  # Pair found
        elif current_sum < target:
            i += 1  # Move left pointer right to increase sum
        else:
            j -= 1  # Move right pointer left to decrease sum

    return None  # No valid pair exists
\`\`\``,
      },
      {
        id: 'indexing-constraints',
        title: '5. Indexing vs. Value Constraints',
        content: `- **Return Values** — If you only need to return the numbers/values, sorting the array is completely valid and allows Two Pointers to work efficiently.
- **Return Original Indices** — If the array is unsorted and you must return original indices, sorting changes element positions, which invalidates standard two-pointer array indices (making Hash Map preferable unless original index tracking is maintained).`,
      },
      {
        id: 'approach-comparison',
        title: '6. Approach Comparison Matrix',
        content: `| Approach | Strategy | Time Complexity | Space Complexity | Best Used When |
|---|---|---|---|---|
| **Brute Force** | Double nested loop checking every pair | O(n²) | O(1) | Simple baseline logic / very small inputs |
| **Hash Map** | Store visited elements and look up targets | O(n) | O(n) | Unsorted data requiring original indices |
| **Two Pointers** | Opposite-end moving pointers on sorted data | O(n log n) or O(n) if pre-sorted | O(1) | Pre-sorted data or strict memory limit |`,
      },
    ],
  },

  // ============================================================
  // ALGORITHM-LEVEL NOTES: Remove Duplicates from Sorted Array
  // ============================================================
  {
    categoryId: 'two-pointers',
    algorithmId: 'remove-duplicates-sorted',
    title: 'Remove Duplicates from Sorted Array — Study Notes',
    lastUpdated: '2025-12-16',
    sections: [
      {
        id: 'decision-checklist',
        title: '1. Decision Checklist: Identifying Two Pointers',
        content: `Before coding, check if the problem meets the **4 core criteria** for applying the Two Pointer pattern:

1. **Data Structure** — The problem is built on an **Array**.
2. **Sorted Input** — The array is already **sorted**.
3. **Operation Type** — The task requires **removing duplicates** or **rearranging** elements.
4. **Space Constraint** — Explicit requirement to modify the array **in-place** with no extra space.`,
      },
      {
        id: 'intuition',
        title: '2. Intuition & Real-World Analogy (CM & Officer)',
        content: `### The Two Roles

To conceptualize two pointers working in tandem, imagine a housing allocation analogy:

- **Officer (slow pointer)** — Tracks the index of the **last filled unique slot**. Starts at index \`0\` because the first element of a sorted array is guaranteed to be unique.
- **CM (fast pointer)** — Traverses the array from index \`1\` to \`n - 1\` to inspect every element.

### Why Sorted Array Helps

In a sorted array, duplicate elements are **guaranteed to sit adjacent** to each other in contiguous blocks. This means we only need to compare each element with the last unique element seen so far.

### Why Brute Force is Worse

Gathering each unique group into separate auxiliary arrays requires **extra storage**, leading to \`O(n)\` space complexity. Two pointers handle everything in **a single pass with O(1) space**.`,
      },
      {
        id: 'algorithm-logic',
        title: '3. Core Algorithm Logic',
        content: `1. **Initialization** — Set \`Officer = 0\`, \`CM = 1\`, and \`res = 1\` (first element is always unique).
2. **Duplicate Check**
   - If \`arr[CM] == arr[CM - 1]\` → duplicate, CM just advances.
   - If \`arr[CM] != arr[CM - 1]\` → new unique detected.
3. **Placement Action**
   - Copy \`arr[CM]\` into the next slot at \`arr[Officer + 1]\`
   - Increment \`Officer++\`
   - Increment \`res++\`
   - Advance \`CM++\`
4. **No Swapping Needed** — Overwriting elements directly at \`arr[Officer + 1]\` is sufficient because only the **first unique array slots** matter for the output. Order of trailing garbage doesn't matter.

> **Officer vs. CM in Pseudocode:** In the pseudocode below, these two pointers are named \`i\` and \`j\` respectively — \`i\` is the Officer, \`j\` is the CM.`,
      },
      {
        id: 'dry-run',
        title: '4. Step-by-Step Dry Run',
        content: `**Example:** \`arr = [1, 1, 2, 3]\`, \`n = 4\`

**Initial State:** \`Officer = 0\`, \`res = 1\`, \`CM = 1\`

| Iteration | CM | arr[CM] | Compare with | Result | Action | Officer | res |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | arr[0] = 1 | Equal (Duplicate) | Skip | 0 | 1 |
| 2 | 2 | 2 | arr[1] = 1 | Not equal (Unique) | Place 2 at arr[1] | 1 | 2 |
| 3 | 3 | 3 | arr[2] = 2 | Not equal (Unique) | Place 3 at arr[2] | 2 | 3 |
| End | 4 | — | — | CM = n → exit | — | 2 | 3 |

**Output:** Modified array = \`[1, 2, 3, 3]\`, returning \`res = 3\` unique elements.

> Only the first \`res\` elements \`[1, 2, 3]\` matter. Trailing elements are garbage.`,
      },
      {
        id: 'pseudocode',
        title: '5. Pseudocode',
        content: `\`\`\`text
FUNCTION removeDuplicates(arr, n):
    IF n == 0:
        RETURN 0

    i = 0

    FOR j = 1 TO n - 1:
        IF arr[j] != arr[i]:
            i = i + 1
            arr[i] = arr[j]

    RETURN i + 1
END FUNCTION
\`\`\``,
      },
      {
        id: 'complexity',
        title: '6. Complexity Analysis',
        content: `- **Time Complexity: O(n)** — The CM pointer traverses the array in a single linear pass. Each element is inspected exactly once.
- **Space Complexity: O(1)** — The array is modified strictly in-place without allocating any secondary arrays.

### Time Complexity Rule

When calculating the overall runtime for independent tasks, the **dominating (maximum)** complexity term determines the overall total. For example: \`O(n) + O(n log n) = O(n log n)\`.`,
      },
    ],
  },
];

// ============================================================
// Lookup helpers
// ============================================================

export function getNotesByCategory(categoryId: string): NotesEntry | undefined {
  return allNotes.find((n) => n.categoryId === categoryId && !n.algorithmId);
}

export function getNotesByAlgorithm(
  categoryId: string,
  algorithmId: string
): NotesEntry | undefined {
  return allNotes.find(
    (n) => n.categoryId === categoryId && n.algorithmId === algorithmId
  );
}