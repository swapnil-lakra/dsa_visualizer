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
  // CATEGORY-LEVEL NOTES: Fundamentals — Time Complexity
  // ============================================================
  {
    categoryId: 'fundamentals',
    title: 'Mastering Time Complexity — Study Notes',
    lastUpdated: '2025-12-16',
    sections: [
      {
        id: 'overview',
        title: '1. Overview & Core Purpose',
        content: `- **Why Time Complexity Matters** — Understanding time complexity allows you to choose the correct algorithm for a problem **before** writing code.
- **Input-Driven Algorithm Selection** — Even if a pattern isn't immediately obvious, the **input size (n)** specified in problem constraints provides a direct hint about which algorithms will pass and which will cause a **Time Limit Exceeded (TLE)** error.`,
      },
      {
        id: 'operations-benchmark',
        title: '2. The Operations Benchmark (Online Judges)',
        content: `- **The Golden Rule** — Standard online judges (e.g., LeetCode, GeeksforGeeks) generally allow up to **10⁸ simple operations** per submission.
- **Language Handling** — Platform execution limits are adjusted based on the language (e.g., C++ may get ~1s, Python ~2s, JavaScript ~3s), but the maximum allowed number of simple operations (**10⁸**) remains constant across languages.
- **Definition of Simple Operation** — Basic assignments (\`a = 10\`), arithmetic (\`a = b + c\`), and simple prints (\`print("hello")\`) each count as **1 simple operation** taking constant unit time.`,
      },
      {
        id: 'input-size-benchmark',
        title: '3. Choosing the Target Time Complexity from Input Size (n)',
        content: `By checking the maximum value of **n** given in the problem statement, you can instantly determine the maximum allowed time complexity:

| Input Size (n) | Max Allowed Complexity | Max Operations Calculation | Will Fail |
|---|---|---|---|
| n ≤ 10 | O(n!), O(2ⁿ), O(n³), O(n²) | 10! = 3.6 × 10⁶ operations (< 10⁸) | O(nⁿ) = 10¹⁰ > 10⁸ |
| n ≤ 1,000 (10³) | O(n²) | (10³)² = 10⁶ operations (< 10⁸) | O(n³) = 10⁹ > 10⁸ |
| n ≤ 10⁵ (100,000) | O(n log n) or O(n) | 10⁵ · log₂(10⁵) ≈ 3 × 10⁶ operations (< 10⁸) | O(n²) = 10¹⁰ > 10⁸ |
| n ≤ 10⁸ | O(n) | 10⁸ operations (= 10⁸) | O(n log n) > 10⁸ |
| n ≥ 10⁹ | O(log n) | log₂(10⁹) ≈ 30 operations (< 10⁸) | O(n) = 10⁹ > 10⁸ |`,
      },
      {
        id: 'math-rules',
        title: '4. Mathematical Rules for Deriving Big-O Complexity',
        content: `### A. Constant Time O(1)

**O(1)** does not mean a program executes in literally 1 second or 1 step — it means the execution time is **constant** and completely **independent of the input size (n)**.

### B. Independent Section Decomposition

Break a program into independent sections (lines or blocks of code that execute and terminate independently).

**Rule:** \`Total Program Complexity = max(Complexity of Section₁, Complexity of Section₂, ..., Complexity of Sectionₖ)\`

In plain words — **total complexity = the maximum complexity among all independent sections.**

### C. Dominant Term & Dropping Constants

When evaluating polynomial expressions (e.g., \`n² + n + 1\` or \`n - 1\`), only retain the term with the **highest power of n** (highest growth rate) and discard lower-order terms and constant multipliers.

- \`O(n - 1)\` → **O(n)**
- \`O(n² + n + 1)\` → **O(n²)**
- \`O(1 + n + n log n)\` → **O(n log n)**`,
      },
      {
        id: 'code-patterns',
        title: '5. Code Pattern Analysis & Examples',
        content: `### Example 1: Fixed-Count Loop (Input-Independent)

\`\`\`python
for i in range(100):
    print("Hello")
\`\`\`

- **Analysis** — Runs exactly 100 times regardless of whether \`n = 10\` or \`n = 10⁵\`.
- **Complexity** — **O(1)** (Constant Time).

### Example 2: Single Linear Loop

\`\`\`python
for i in range(n):
    print("World")
\`\`\`

- **Analysis** — Executed \`n\` times, performing 1 simple operation per iteration (\`n × O(1)\`).
- **Complexity** — **O(n)**.

### Example 3: Nested Loops

\`\`\`python
for i in range(n):
    for j in range(n):
        print("Hello")
\`\`\`

- **Analysis** — Outer loop runs \`n\` times; for each outer iteration, inner loop runs \`n\` times. Total operations = \`n × n × 1 = n²\`.
- **Complexity** — **O(n²)**.
- *(Note: Triply nested \`n\`-loops produce \`O(n³)\`.)*

### Example 4: Multi-Section Program (Print + Loop + Sorting)

\`\`\`python
# Section 1: Simple Print
print("Starting program")

# Section 2: Linear Loop
for i in range(n):
    print(arr[i])

# Section 3: Built-in Array Sort
arr.sort()  # O(n log n)
\`\`\`

- **Analysis:**
  - Section 1 = **O(1)**
  - Section 2 = **O(n)**
  - Section 3 = **O(n log n)**
- **Total Complexity** — \`max(O(1), O(n), O(n log n))\` = **O(n log n)**.`,
      },
      {
        id: 'verification-tip',
        title: '6. Quick Verification Tip: Value Substitution',
        content: `When unsure which complexity class is larger (e.g., comparing **O(n²)** vs **O(n log n)**):

1. Plug in a small concrete test value, such as \`n = 3\`.
2. \`3² = 9\` operations.
3. \`3 × log₂(3) ≈ 3 × 1.58 ≈ 4.75\` operations.
4. Since \`9 > 4.75\`, **O(n²)** grows faster and dominates **O(n log n)**.`,
      },
    ],
  },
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

  // ============================================================
  // ALGORITHM-LEVEL NOTES: Squares of a Sorted Array
  // ============================================================
  {
    categoryId: 'two-pointers',
    algorithmId: 'squares-of-sorted-array',
    title: 'Squares of a Sorted Array — Study Notes',
    lastUpdated: '2025-12-16',
    sections: [
      {
        id: 'problem-statement',
        title: '1. Problem Statement & The Core Challenge',
        content: `**Problem Definition:** Given an array sorted in non-decreasing order containing both negative and positive integers, return a new array containing the squares of each number, also sorted in non-decreasing order.

### Why Simple Squaring Fails

- If all elements in the array are **positive**, squaring each element **preserves** the sorted order.
- When **negative numbers** are present (e.g., \`[-4, -1, 0, 3, 10]\`), squaring turns negative values into positive ones (e.g., \`-4² = 16\`). This **destroys** the sorted order, yielding \`[16, 1, 0, 9, 100]\` — where large squared values end up at the beginning.`,
      },
      {
        id: 'brute-vs-optimal',
        title: '2. Brute Force vs. Optimal Follow-Up',
        content: `| Approach | Strategy | Time Complexity | Space Complexity | Notes |
|---|---|---|---|---|
| **Brute Force** | Square every element, then apply a standard sorting function | O(n log n) | O(n) or O(1) | O(n) to square + O(n log n) to sort |
| **Two Pointer (Optimal)** | Partition into negative/positive components and merge in linear time | O(n) | O(n) | Satisfies interview follow-up constraints |`,
      },
      {
        id: 'prerequisite-merge',
        title: '3. Prerequisite Concept: Merging Two Sorted Arrays',
        content: `To solve the squaring problem in linear time, you must first understand how to merge two independently sorted arrays:

1. **Pointer Setup** — Place pointer \`i\` at index 0 of Array 1 and pointer \`j\` at index 0 of Array 2.
2. **Comparison Step** — Compare \`Array1[i]\` and \`Array2[j]\`. Place the smaller element into the result array at position \`id\`.
3. **Pointer Movement** — Advance whichever pointer contributed its element (\`i++\` or \`j++\`), and advance \`id++\`.
4. **Exhaustion Handling** — When one pointer reaches the end of its array, append all remaining elements from the other array directly into the result array.

> **Complexity:** Merges both arrays in single-pass linear time — \`O(n + m)\` — without calling any sort function.`,
      },
      {
        id: 'key-intuition',
        title: '4. Key Intuition: Reducing Squaring to Array Merging',
        content: `The problem can be solved by recognizing how squaring affects negative vs. positive parts of a sorted array:

### Negative Portion Property

- Taking the negative elements (e.g., \`[-4, -2, -1]\`) and squaring them gives \`[16, 4, 1]\`.
- Because **smaller negative numbers have larger absolute values**, squaring negative numbers produces an array sorted in **descending** order.
- Reversing this squared array produces \`[1, 4, 16]\`, which is now sorted in **ascending** order.

### Positive Portion Property

- Taking the positive elements (e.g., \`[1, 2, 4]\`) and squaring them gives \`[1, 4, 16]\`, which remains naturally sorted in **ascending** order.

### The Breakthrough

- You now have two separate ascending sorted arrays: \`[1, 4, 16]\` (from the negative portion, reversed) and \`[1, 4, 16]\` (from the positive portion).
- **Merging** these two sorted arrays using Two Pointers yields the final sorted array in **O(n) time**.`,
      },
      {
        id: 'decision-branches',
        title: '5. Algorithm Decision Branches',
        content: `### Case 1: All Elements are Positive (No Negative Elements)

If the negative array size is 0, simply square every element in-place or into a result array and return.

### Case 2: All Elements are Negative (No Positive Elements)

If the positive array size is 0, square every element, reverse the resulting array, and return.

### Case 3: Mixed Array (Both Negative and Positive Elements Present)

1. Separate negative elements into list **A** and positive elements into list **B**.
2. Square all elements in **A** and reverse **A**.
3. Square all elements in **B**.
4. Use the **two-pointer merge** algorithm to combine **A** and **B** into the final result array.

> **Note:** The elegant pseudocode below collapses all three cases into a single loop by filling the result from **right to left** — comparing the squared values at both ends and picking the larger one.`,
      },
      {
        id: 'pseudocode',
        title: '6. High-Level Pseudocode',
        content: `\`\`\`text
FUNCTION sortedSquares(nums):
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
END FUNCTION
\`\`\``,
      },
      {
        id: 'complexity',
        title: '7. Complexity Summary',
        content: `- **Time Complexity: O(n)** — Traversing the input array, squaring/reversing partitions, and merging with two pointers each operate in linear time.
- **Space Complexity: O(n)** — Required to store the auxiliary positive/negative partitions and the output array.`,
      },
    ],
  },
    // ============================================================
  // ALGORITHM-LEVEL NOTES: 3Sum (Triplet Sum to Zero)
  // ============================================================
  {
    categoryId: 'two-pointers',
    algorithmId: 'three-sum',
    title: '3Sum (Triplet Sum to Zero) — Study Notes',
    lastUpdated: '2025-12-18',
    sections: [
      {
        id: 'problem-statement',
        title: '1. Problem Statement & Constraints',
        content: `**Goal:** Given an integer array, find **all unique triplets** \`[nums[i], nums[j], nums[k]]\` such that \`nums[i] + nums[j] + nums[k] == 0\`.

**Constraint:** Duplicate triplets are **strictly forbidden** in the output. For example, \`[1, -1, 0]\` and \`[1, 0, -1]\` are considered identical — only one should be returned.`,
      },
      {
        id: 'pattern-identification',
        title: '2. Pattern Identification & Brute Force',
        content: `- **Why Two Pointers Applies** — The input is an array requiring us to find **multiple elements (triplets)** rather than a single target. Sorting the array enables pointer coordination.
- **Brute Force Approach** — Running three nested loops (\`i, j, k\`) to evaluate all triplet combinations yields **O(n³)** time complexity and **O(1)** space complexity.`,
      },
      {
        id: 'core-intuition',
        title: '3. Core Intuition: Reducing 3Sum to 2Sum',
        content: `- Fix one element \`nums[i]\` in an outer loop.
- The equation \`nums[i] + x + y = 0\` simplifies to finding a pair \`(x, y)\` such that \`x + y = -nums[i]\`.
- This transforms **3Sum into running 2Sum** with \`target = -nums[i]\` for each element \`i\` in the array.

> **Key Insight:** Two-pointer coordination works because we've sorted the array. For each fixed \`nums[i]\`, we search for a pair in the remaining suffix using opposite-end pointers.`,
      },
      {
        id: 'duplicate-handling',
        title: '4. Handling Duplicate Triplets',
        content: `To ensure all returned triplets are unique, duplicate values must be skipped in **both** the outer and inner loops:

### Outer Loop (i)

\`\`\`text
IF i > 0 AND arr[i] == arr[i - 1]:
    CONTINUE
\`\`\`

### Inner Pointers (left & right)

When \`sum == 0\`, save the triplet, then skip duplicates using lookahead loops **before** the final advance:

\`\`\`text
WHILE left < right AND arr[left] == arr[left + 1]:
    left = left + 1
WHILE left < right AND arr[right] == arr[right - 1]:
    right = right - 1

left = left + 1
right = right - 1
\`\`\`

> **Why lookahead?** The current \`left\` and \`right\` point to the triplet we just recorded. Lookahead skips any duplicates that would produce the **same** triplet again. After skipping, the final \`+1\`/\`-1\` moves past the "safe" element.`,
      },
      {
        id: 'pointer-boundaries',
        title: '5. Pointer Boundaries',
        content: `- **Outer Loop Range** — \`i\` iterates from \`0\` to \`n - 3\` (\`i < n - 2\`), because at least **two elements** must remain after \`i\` to form a pair.
- **Inner Pointers** — \`left\` starts at \`i + 1\` and \`right\` starts at \`n - 1\`.`,
      },
      {
        id: 'pseudocode',
        title: '6. Pseudocode',
        content: `\`\`\`text
FUNCTION threeSum(arr):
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

    RETURN result
\`\`\``,
      },
      {
        id: 'complexity',
        title: '7. Complexity Analysis',
        content: `- **Time Complexity: O(n²)** — Sorting takes **O(n log n)**, and the outer loop runs **O(n)** times with an inner two-pointer search taking **O(n)** time. Total: \`O(n log n + n²) = O(n²)\`.
- **Space Complexity: O(1)** auxiliary space (excluding space needed for storing the output).`,
      },
      {
        id: 'comparison',
        title: '8. Comparison with 3Sum Closest',
        content: `| Problem | Target | Goal | Duplicate Handling | Time Complexity | Space Complexity |
|---|---|---|---|---|---|
| **3Sum** | Fixed 0 | Return all unique triplets | Required for \`i\`, \`left\`, \`right\` | O(n²) | O(1) |
| **3Sum Closest** | Variable target | Return single closest sum | Not required (single solution assumed) | O(n²) | O(1) |`,
      },
    ],
  },

  // ============================================================
  // ALGORITHM-LEVEL NOTES: 3Sum Closest
  // ============================================================
  {
    categoryId: 'two-pointers',
    algorithmId: 'three-sum-closest',
    title: '3Sum Closest — Study Notes',
    lastUpdated: '2025-12-18',
    sections: [
      {
        id: 'problem-statement',
        title: '1. Problem Statement & Core Concept',
        content: `**Goal:** Given an integer array and a target, find three integers whose sum is **closest to target** and return that sum.

### Definition of "Closest"

Distance is measured by **absolute difference**: \`diff = abs(current_sum - target)\`. The objective is to **minimize** this difference.

### Best Possible Case

If \`current_sum == target\`, the difference is **0**, which is the **optimal** result — return immediately.`,
      },
      {
        id: 'algorithm-mechanics',
        title: '2. Algorithm Mechanics',
        content: `1. **Sort Array** — Sort the array in non-decreasing order.
2. **Track Best Difference** — Maintain \`min_diff\` initialized to infinity and \`closest_sum\` to record the target sum.
3. **Traverse & Calculate** — For each element \`i\` from \`0\` to \`n - 3\`, set \`left = i + 1\` and \`right = n - 1\`.
4. **Update Best Sum** — Compute \`diff = abs(current_sum - target)\`. If \`diff < min_diff\`, update \`min_diff = diff\` and \`closest_sum = current_sum\`.
5. **Adjust Pointers**
   - If \`current_sum == target\` → **return \`current_sum\` immediately** (no closer sum possible).
   - If \`current_sum < target\` → increment \`left += 1\` to **increase** sum.
   - If \`current_sum > target\` → decrement \`right -= 1\` to **decrease** sum.

> **No Duplicate Handling Needed** — The problem statement guarantees exactly one solution. Unlike 3Sum, we don't need duplicate skipping logic.`,
      },
      {
        id: 'pseudocode',
        title: '3. Pseudocode',
        content: `\`\`\`text
FUNCTION threeSumClosest(nums, target):
    SORT nums in ascending order
    min_diff = +INFINITY
    result = -INFINITY

    FOR i FROM 0 TO length(nums) - 3:
        left = i + 1
        right = length(nums) - 1

        WHILE left < right:
            sum = nums[i] + nums[left] + nums[right]
            diff = ABSOLUTE_VALUE(sum - target)

            // Update best sum if a smaller difference from target is found
            IF min_diff > diff:
                min_diff = diff
                result = sum

            IF sum == target:
                // Exact target match found; no closer sum is possible
                RETURN sum
            ELSE IF sum > target:
                // Sum is greater than target, move right pointer left to reduce sum
                right = right - 1
            ELSE:
                // Sum is smaller than target, move left pointer right to increase sum
                left = left + 1

    RETURN result
\`\`\``,
      },
      {
        id: 'complexity',
        title: '4. Complexity Analysis',
        content: `- **Time Complexity: O(n²)** — Sorting takes **O(n log n)** and the nested two-pointer iteration takes **O(n²)**. Total: \`O(n log n + n²) = O(n²)\`.
- **Space Complexity: O(1)** auxiliary space.`,
      },
      {
        id: 'comparison',
        title: '5. Comparison with 3Sum',
        content: `| Problem | Target | Goal | Duplicate Handling | Time Complexity | Space Complexity |
|---|---|---|---|---|---|
| **3Sum** | Fixed 0 | Return all unique triplets | Required for \`i\`, \`left\`, \`right\` | O(n²) | O(1) |
| **3Sum Closest** | Variable target | Return single closest sum | Not required (single solution assumed) | O(n²) | O(1) |`,
      },
    ],
  },
    // ============================================================
  // ALGORITHM-LEVEL NOTES: Triplets with Smaller Sum
  // ============================================================
  {
    categoryId: 'two-pointers',
    algorithmId: 'triplets-smaller-sum',
    title: 'Triplets with Smaller Sum — Study Notes',
    lastUpdated: '2025-12-20',
    sections: [
      {
        id: 'problem-statement',
        title: '1. Problem Statement & Constraints',
        content: `**Goal:** Given an array of **n distinct integers** and a target value \`sum\`, find the **number of unique index triplets** \`(i, j, k)\` such that:

\`\`\`text
arr[i] + arr[j] + arr[k] < sum
\`\`\`

**Constraint:** All elements in the array are **distinct**, so duplicate handling is **not** required.`,
      },
      {
        id: 'core-intuition',
        title: '2. Core Intuition & 2-Pointer Mechanics',
        content: `- **Setup** — Sort the array in **ascending** order.
- **Outer Loop** — Fix index \`i\` from \`0\` to \`n - 3\`.
- **Inner Pointers** — For each fixed \`i\`, initialize \`left = i + 1\` and \`right = n - 1\`.
- **Sum Comparison** — Calculate \`current_sum = arr[i] + arr[left] + arr[right]\`.`,
      },
      {
        id: 'key-shortcut',
        title: '3. The Key Shortcut: (right - left)',
        content: `- **When \`current_sum >= target\`** — The sum is **too large**. Decrement \`right -= 1\` to reduce the sum.
- **When \`current_sum < target\`** — Since the array is sorted, if \`arr[i] + arr[left] + arr[right] < target\`, then **substituting \`right\` with any element to its left** (indices between \`left + 1\` and \`right - 1\`) will **also produce a sum strictly less than target**.

Therefore, for this fixed \`(i, left)\` pair, there are **\`right - left\` valid triplets**. Add \`right - left\` **directly** to the total count, then increment \`left += 1\`.

> **Why this works:** The sorted array gives us a monotonic property — as the third element gets smaller (moving left), the sum gets smaller. So once \`arr[left]\` is valid with \`arr[right]\`, all elements between them are also valid. **Batch counting** avoids an inner loop.`,
      },
      {
        id: 'pseudocode',
        title: '4. Pseudocode',
        content: `\`\`\`text
FUNCTION countTriplets(arr, targetSum):
    n = length(arr)
    IF n < 3:
        RETURN 0

    SORT(arr)          // ascending order mein sort karein
    count = 0

    FOR i = 0 TO n - 3:
        left = i + 1
        right = n - 1

        WHILE left < right:
            currentSum = arr[i] + arr[left] + arr[right]

            IF currentSum < targetSum:
                count = count + (right - left)
                left = left + 1
            ELSE:
                right = right - 1

    RETURN count
\`\`\``,
      },
      {
        id: 'complexity',
        title: '5. Complexity Analysis',
        content: `- **Time Complexity: O(n²)** — Sorting takes **O(n log n)** and the nested two-pointer traversal takes **O(n²)**. Total: \`O(n log n + n²) = O(n²)\`.
- **Space Complexity: O(1)** auxiliary space.`,
      },
      {
        id: 'comparison',
        title: '6. Summary — Two Pointers Pattern: Most Important Questions',
        content: `| Problem | Key Challenge | Pointer Strategy | Core Formula / Rule | Time | Space |
|---|---|---|---|---|---|
| **Triplets with Smaller Sum** | Count triplets with sum < target. | Fixed \`i\` + \`left\` & \`right\`. | If sum < target, add \`(right - left)\`. | O(n²) | O(1) |
| **Dutch National Flag** | Sort 0, 1, 2 in 1 pass in-place. | 3 pointers (\`low\`, \`mid\`, \`high\`). | Swap 0 to low, 2 to high (do not advance mid on 2). | O(n) | O(1) |`,
      },
    ],
  },

  // ============================================================
  // ALGORITHM-LEVEL NOTES: Dutch National Flag (Sort Colors)
  // ============================================================
  {
    categoryId: 'two-pointers',
    algorithmId: 'dutch-national-flag',
    title: 'Dutch National Flag (Sort Colors) — Study Notes',
    lastUpdated: '2025-12-20',
    sections: [
      {
        id: 'problem-statement',
        title: '1. Problem Statement & Constraints',
        content: `**Goal:** Given an unsorted array containing only **0s, 1s, and 2s**, sort the array **in-place** so all 0s come first, followed by 1s, and then 2s.

**Constraints:**
- Must be solved **in-place** (no extra arrays)
- **Without using library sorting functions**
- In a **single linear pass**`,
      },
      {
        id: 'approach-comparison',
        title: '2. Approach Comparison',
        content: `| Approach | Strategy | Time | Space | Passes | Notes |
|---|---|---|---|---|---|
| **Brute Force** | Partition into 3 separate sub-arrays (0s, 1s, 2s) and concatenate | O(n) | O(n) | 2 | **Fails space constraint** |
| **Counting Sort** | Count frequencies of 0, 1, 2 in pass 1; overwrite array in pass 2 | O(n) | O(1) | 2 | Requires **2 full array passes** |
| **Dutch National Flag (Optimal)** | 3-pointer partition algorithm | O(n) | O(1) | **1** | Single pass optimal solution |`,
      },
      {
        id: 'three-pointers-regions',
        title: '3. The 3 Pointers & 4 Array Regions',
        content: `The array is conceptually partitioned into **four distinct regions** using three pointers: \`low\`, \`mid\`, and \`high\`:

| Region | Contents | Notes |
|---|---|---|
| \`[0 .. low]\` | Only 0s | Confirmed final positions |
| \`[low + 1 .. mid - 1]\` | Only 1s | Confirmed final positions |
| \`[mid .. high - 1]\` | Unknown / Unsorted | Currently under inspection |
| \`[high .. n - 1]\` | Only 2s | Confirmed final positions |

**Initial setup (pseudocode):** \`low = -1\`, \`mid = 0\`, \`high = n\`

> **Classic variant:** Some references initialize \`low = 0\`, \`high = n - 1\` and use \`while mid <= high\` with unconditional swaps. The pseudocode here uses the **optimized variant** with sentinel boundaries (\`-1\`, \`n\`) that **skips redundant self-swaps** — explained in the next section. Both produce the same sorted output.`,
      },
      {
        id: 'iterative-logic',
        title: '4. Iterative Logic (while mid < high)',
        content: `### Case 1: \`arr[mid] == 0\`

Target — move the 0 into the 0s region at position \`low + 1\`:

- If \`arr[low + 1] == 0\` → **no swap needed** (already 0 there). Expand 0s region: \`low += 1\`, \`mid += 1\`
- Else → **swap** \`arr[low + 1]\` and \`arr[mid]\`, then \`low += 1\`, \`mid += 1\`

**Why is it safe to advance mid?** \`arr[low + 1]\` originally held a **1** (it's in the 1s region boundary). After swapping, the 1 moves to \`mid\`, and since it's already in its correct region, we can advance \`mid\` past it.

### Case 2: \`arr[mid] == 1\`

The 1 is **already in its designated middle region**. Simply advance: \`mid += 1\`.

### Case 3: \`arr[mid] == 2\`

Target — move the 2 into the 2s region at position \`high - 1\`:

- If \`arr[high - 1] == 2\` → **no swap needed** (already 2 there). Expand 2s region: \`high -= 1\`
- Else → **swap** \`arr[high - 1]\` and \`arr[mid]\`, then \`high -= 1\`

> ⚠️ **CRITICAL RULE — Do NOT increment \`mid\` on Case 3.** The element swapped from \`high - 1\` comes from the **uninspected region** (unknown). It could be 0, 1, or 2 — we must evaluate it at index \`mid\` in the **next iteration**.`,
      },
      {
        id: 'pseudocode',
        title: '5. Pseudocode',
        content: `\`\`\`text
FUNCTION sortColors(nums):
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
END FUNCTION
\`\`\``,
      },
      {
        id: 'complexity',
        title: '6. Complexity Analysis',
        content: `- **Time Complexity: O(n)** — Solved in a single linear pass. The \`mid\` pointer moves at most \`n\` times, and each element is inspected once.
- **Space Complexity: O(1)** — Strictly in-place. Only three pointer variables used.`,
      },
      {
        id: 'comparison',
        title: '7. Summary — Two Pointers Pattern: Most Important Questions',
        content: `| Problem | Key Challenge | Pointer Strategy | Core Formula / Rule | Time | Space |
|---|---|---|---|---|---|
| **Triplets with Smaller Sum** | Count triplets with sum < target. | Fixed \`i\` + \`left\` & \`right\`. | If sum < target, add \`(right - left)\`. | O(n²) | O(1) |
| **Dutch National Flag** | Sort 0, 1, 2 in 1 pass in-place. | 3 pointers (\`low\`, \`mid\`, \`high\`). | Swap 0 to low, 2 to high (do not advance mid on 2). | O(n) | O(1) |`,
      },
    ],
  },

    // ============================================================
  // CATEGORY-LEVEL NOTES: Sliding Window — Introduction
  // ============================================================
  {
    categoryId: 'sliding-window',
    title: 'Introduction to Sliding Window — Study Notes',
    lastUpdated: '2025-12-21',
    sections: [
      {
        id: 'core-concept',
        title: '1. Core Concept & Intuition',
        content: `- **Definition** — The **Sliding Window** pattern uses two pointers (\`low\` and \`high\`) to define a **contiguous range (window)** over an array or string that dynamically or steadily shifts rightward.
- **Relationship to Two Pointers** — Sliding Window builds directly on top of the **Two Pointer** pattern.

### Pointer Mechanics

| Action | How | Effect |
|---|---|---|
| **Expanding the Window** | Increment \`high++\` | Right edge moves forward — **adds** new elements to the window |
| **Shrinking the Window** | Increment \`low++\` | Left edge moves forward — **removes** elements from the window |

> **Key Rule:** Both pointers move **exclusively in the rightward direction**.`,
      },
      {
        id: 'decision-flowchart',
        title: '2. Decision Flowchart: When to Use Sliding Window?',
        content: `Before applying Sliding Window, verify the problem against these **three criteria**:

1. **Data Structure** — The input must be an **Array** or a **String**. *(It does not apply to Linked Lists in 99.9% of cases)*.
2. **Contiguous Sub-structure** — The problem requires evaluating a **Subarray** (for arrays) or a **Substring** (for strings).
   - ⚠️ **Critical Distinction** — Subarrays and substrings are strictly **contiguous**. Do not confuse them with **subsequences**, which allow non-contiguous elements.
3. **Target Operations / Keywords** — The problem asks to calculate or optimize one of the following metrics across contiguous windows:
   - **Extremes** — Maximum, Minimum, Longest, Shortest
   - **Aggregates** — Sum, Average, Count
   - **Constraints** — At most \`k\`, At least \`k\`, Exactly \`k\``,
      },
      {
        id: 'types',
        title: '3. Types of Sliding Window',
        content: `The Sliding Window pattern is categorized into **two main types** based on whether the window size is fixed or dynamic:

\`\`\`text
                     ┌─────────────────────────┐
                     │     Sliding Window      │
                     └────────────┬────────────┘
                                  │
         ┌────────────────────────┴────────────────────────┐
         ▼                                                 ▼
┌──────────────────┐                              ┌──────────────────┐
│ Fixed Size Window│                              │ Dynamic Window   │
│ (Length K given) │                              │ (Length varies)  │
└──────────────────┘                              └──────────────────┘
\`\`\`

1. **Fixed-Size Window** — The length/size (\`k\`) of the subarray or substring is **explicitly specified** in the problem statement.
2. **Dynamic / Variable-Size Window** — The length of the subarray or substring is **not fixed**, allowing the window to expand or shrink freely depending on problem constraints.`,
      },
      {
        id: 'fixed-size-mechanics',
        title: '4. Fixed-Size Window Mechanics',
        content: `### Problem Scenario

Find the **maximum sum** of all contiguous subarrays of a **fixed length \`k = 3\`**.

### Brute Force vs. Sliding Window

| Approach | Strategy | Time Complexity |
|---|---|---|
| **Brute Force** | Generate all subarrays of size \`k\` and sum their elements independently from scratch | O(n · k) |
| **Sliding Window** | Compute the sum of the first window, then update the sum incrementally as the window shifts | **O(n)** |

### Window Transition Formula

Instead of re-adding all elements when shifting the window from position \`i\` to \`i+1\`, notice that the middle elements remain **overlapping**:

\`\`\`text
New Window Sum = Current Window Sum - Outgoing Element (Left) + Incoming Element (Right)
\`\`\`

### Algorithm Steps

1. **Step 1** — Compute sum of the initial window of size \`k\`.
2. **Step 2** — Slide the window right by 1 index.
3. **Step 3** — Subtract \`arr[low]\` (element exiting left) and add \`arr[high]\` (element entering right).`,
      },
      {
        id: 'dynamic-mechanics',
        title: '5. Dynamic / Variable-Size Window Mechanics',
        content: `- **When to Use** — Applied when the problem **does not specify** a fixed window size \`k\`.
- **Behavior** — The window dynamically **expands** (via \`high++\`) to satisfy a condition or **shrinks** (via \`low++\`) to fix a violated condition.
- **Window Size Variability** — Depending on the state of the array, the window width may grow large or shrink small throughout execution.`,
      },
      {
        id: 'summary-matrix',
        title: '6. Summary Matrix',
        content: `| Property | Two Pointers (General) | Fixed Sliding Window | Dynamic Sliding Window |
|---|---|---|---|
| **Pointer Movement** | Opposite ends or same direction | Moving together at distance \`k\` | Moving independently rightward |
| **Window Length** | Variable / N/A | Fixed to constant \`k\` | Dynamic (grows and shrinks) |
| **Primary Trigger** | Sorted Array / Pairs / Triplets | *"Subarray of size K"* + Max/Min/Sum | *"Longest/Shortest Substring/Subarray"* |`,
      },
    ],
  },
    // ============================================================
  // ALGORITHM-LEVEL NOTES: Max Sum Subarray of Size K
  // ============================================================
  {
    categoryId: 'sliding-window',
    algorithmId: 'max-subarray-size-k',
    title: 'Max Sum Subarray of Size K — Study Notes',
    lastUpdated: '2025-12-21',
    sections: [
      {
        id: 'framework',
        title: '1. The 4-Step Universal Sliding Window Framework',
        content: `### Pattern Identification Checklist

Before writing code, verify that the problem meets these conditions:

1. **Input Data Structure** — Array, List, or String.
2. **Sub-structure** — Requires evaluating a **contiguous** Subarray or Substring.
3. **Target Metric** — Asks for optimization or calculation of metrics such as **Max, Min, Longest, Shortest, Sum, Count, Average**, or constraints like **At most K, At least K, Exactly K**.

> If all three conditions match, the optimal solution will be **Sliding Window** rather than complex approaches like Dynamic Programming or Trees.

### The 4 Operational Steps

1. **Identify Pattern** — Confirm that the problem matches the Sliding Window criteria.
2. **Determine Window Type** — Classify whether the window is **Fixed-Size** or **Variable/Dynamic-Size**.
3. **Compute Initial Information** — Establish the starting window position and compute its initial state/information (e.g., initial sum).
4. **Slide & Update Information** — Iteratively slide or resize the window, incrementally update its information, and process until reaching the end of the array.`,
      },
      {
        id: 'problem-statement',
        title: '2. Problem Statement & Identification',
        content: `- **Goal** — Given an array of integers and a number \`K\`, find the **maximum sum** among all contiguous subarrays of fixed size \`K\`.
- **Window Classification** — **Fixed-Size Window** because \`K\` is explicitly given in the problem statement.`,
      },
      {
        id: 'intuition',
        title: '3. Intuition: The "Bank Balance" Update Rule',
        content: `- **Naive Recalculation** — Summing all \`K\` elements from scratch for every window takes unnecessary **O(n · K)** work.
- **Incremental Update** — When sliding a fixed window rightward, the **middle elements overlap**. Simply subtract the outgoing element from the left and add the incoming element on the right:

\`\`\`text
New Sum = Current Sum - Outgoing (arr[low - 1]) + Incoming (arr[high])
\`\`\`

### Example — \`arr = [100, 200, 300, 400]\`, \`K = 2\`

- **Window 1** \`[100, 200]\` → Sum = **300**
- **Window 2** \`[200, 300]\` → Sum = 300 − 100 + 300 = **500**
- **Window 3** \`[300, 400]\` → Sum = 500 − 200 + 400 = **700**
- **Maximum Sum = 700**`,
      },
      {
        id: 'pointer-setup-pseudocode',
        title: '4. Pointer Setup & Pseudocode',
        content: `- **Pointer Setup** — Initialize \`low = 0\` and \`high = K - 1\`.
- **First Window** — Compute the initial sum by iterating from index \`0\` to \`high\`.

\`\`\`text
FUNCTION maxSubarraySum(arr, k):
    len = LENGTH(arr)
    low = 0
    high = k - 1
    result = 0
    sum = 0

    IF k <= 0 OR k > len:
        RETURN 0

    FOR i = 0 TO k - 1:
        result = result + arr[i]
        sum = sum + arr[i]

    low = low + 1
    high = high + 1

    WHILE high < len:
        sum = (sum - arr[low - 1]) + arr[high]

        IF sum > result:
            result = sum

        low = low + 1
        high = high + 1

    RETURN result
\`\`\``,
      },
      {
        id: 'complexity',
        title: '5. Complexity Analysis',
        content: `- **Time Complexity: O(n)** — The array is traversed in a **single pass**.
- **Space Complexity: O(1)** auxiliary space.`,
      },
      {
        id: 'summary-matrix',
        title: '6. Summary Matrix: Fixed vs. Variable Window',
        content: `| Feature | Fixed-Size Window (Max Sum) | Variable-Size Window (Min Size Sum) |
|---|---|---|
| **Window Length (K)** | Given explicitly in problem statement | Not specified; dynamic |
| **Pointer Initialization** | \`low = 0\`, \`high = K - 1\` | \`low = 0\`, \`high = 0\` |
| **Pointer Movement** | \`low\` and \`high\` increment together | \`high\` expands rightward; \`low\` catches up to shrink |
| **Core Condition** | Window size remains constant | Window shrinks while \`sum >= target\` |
| **Time Complexity** | O(n) | O(n) amortized |`,
      },
    ],
  },

  // ============================================================
  // ALGORITHM-LEVEL NOTES: Minimum Size Subarray Sum
  // ============================================================
  {
    categoryId: 'sliding-window',
    algorithmId: 'min-size-subarray-sum',
    title: 'Minimum Size Subarray Sum — Study Notes',
    lastUpdated: '2025-12-21',
    sections: [
      {
        id: 'framework',
        title: '1. The 4-Step Universal Sliding Window Framework',
        content: `### Pattern Identification Checklist

Before writing code, verify that the problem meets these conditions:

1. **Input Data Structure** — Array, List, or String.
2. **Sub-structure** — Requires evaluating a **contiguous** Subarray or Substring.
3. **Target Metric** — Asks for optimization or calculation of metrics such as **Max, Min, Longest, Shortest, Sum, Count, Average**, or constraints like **At most K, At least K, Exactly K**.

> If all three conditions match, the optimal solution will be **Sliding Window** rather than complex approaches like Dynamic Programming or Trees.

### The 4 Operational Steps

1. **Identify Pattern** — Confirm that the problem matches the Sliding Window criteria.
2. **Determine Window Type** — Classify whether the window is **Fixed-Size** or **Variable/Dynamic-Size**.
3. **Compute Initial Information** — Establish the starting window position and compute its initial state/information (e.g., initial sum).
4. **Slide & Update Information** — Iteratively slide or resize the window, incrementally update its information, and process until reaching the end of the array.`,
      },
      {
        id: 'problem-statement',
        title: '2. Problem Statement & Identification',
        content: `- **Goal** — Given an array of **positive integers** and a \`target\`, return the **minimum length** of a contiguous subarray whose sum is **>= target**. Return **0** if no such subarray exists.
- **Window Classification** — **Variable / Dynamic-Size Window** because **no fixed length \`K\`** is specified.`,
      },
      {
        id: 'intuition',
        title: '3. Intuition: The "Amazon Hiring & Firing" Analogy',
        content: `- **Starting Position** — Initialize both pointers at the **same origin**: \`low = 0\` and \`high = 0\` (starting with a window of size 1).
- **Hiring (Expanding)** — Advance \`high\` (\`high++\`) and add \`arr[high]\` to \`sum\` to **expand** the window until \`sum >= target\` is satisfied.
- **Firing (Shrinking)** — Once \`sum >= target\` is met:
  1. **Record** the current window length: \`high - low + 1\`
  2. **Shrink** the window from the left to test if a smaller window can still meet the target — subtract the removed element (\`sum -= nums[low]\`) and advance \`low++\` **as long as \`sum >= target\` holds**.

> **Why it works:** Because all numbers are positive, adding more elements always increases the sum. So once we hit \`sum >= target\`, we know a valid window exists — and we can try to **trim from the left** without breaking the condition. The moment \`sum < target\`, we need to expand again.`,
      },
      {
        id: 'pseudocode',
        title: '4. Pseudocode',
        content: `\`\`\`text
FUNCTION minSubArrayLen(target, nums):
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
        RETURN 0
\`\`\``,
      },
      {
        id: 'complexity',
        title: '5. Complexity Analysis',
        content: `- **Time Complexity: O(n) amortized** — Even with the **nested while loop**, both \`low\` and \`high\` move forward **at most n times** each. Total work is O(n), not O(n²).
- **Space Complexity: O(1)** auxiliary space.`,
      },
      {
        id: 'summary-matrix',
        title: '6. Summary Matrix: Fixed vs. Variable Window',
        content: `| Feature | Fixed-Size Window (Max Sum) | Variable-Size Window (Min Size Sum) |
|---|---|---|
| **Window Length (K)** | Given explicitly in problem statement | Not specified; dynamic |
| **Pointer Initialization** | \`low = 0\`, \`high = K - 1\` | \`low = 0\`, \`high = 0\` |
| **Pointer Movement** | \`low\` and \`high\` increment together | \`high\` expands rightward; \`low\` catches up to shrink |
| **Core Condition** | Window size remains constant | Window shrinks while \`sum >= target\` |
| **Time Complexity** | O(n) | O(n) amortized |`,
      },
    ],
  },

  // ============================================================
  // ALGORITHM-LEVEL NOTES: Longest Substring with K Uniques
  // ============================================================
  {
    categoryId: 'sliding-window',
    algorithmId: 'longest-substring-k-unique',
    title: 'Longest Substring with K Uniques — Study Notes',
    lastUpdated: '2025-12-22',
    sections: [
      {
        id: 'framework',
        title: '1. Universal Template for Variable-Size Sliding Window',
        content: `In **variable-size window** problems, the window length is **not fixed** beforehand; it expands and shrinks dynamically based on problem constraints.

### The 4-Step Operational Framework

1. **Initialize Pointers & State** — Set \`low = 0\` and \`high = 0\`. Use a **Hash Map** to track character/element frequencies representing the window's state.
2. **Expand Window (high++)** — Advance \`high\` through the string/array. Include \`s[high]\` into the frequency hash map.
3. **Shrink Window (while invalid state)** — If the state **violates** the problem condition, shrink the window from the left:
   - Decrement frequency of \`s[low]\` in the hash map (remove the key if frequency hits 0).
   - Advance \`low++\`.
   - Repeat inside a \`while\` loop until the window state becomes **valid** again.
4. **Record Result** — Once valid, update the maximum or minimum window length (\`high - low + 1\`) in your result variable.

### Universal Pseudocode

\`\`\`text
FUNCTION variableSlidingWindow(s, k):
    // Step 1: Initialize window pointers, state map, and answer
    low = 0
    maxLen = 0
    freqMap = EMPTY_MAP()

    // Expand right boundary (high) one element at a time
    FOR high = 0 TO LENGTH(s) - 1:

        // Step 2: Include incoming element into current window
        currentChar = s[high]
        freqMap[currentChar] = GET_OR_DEFAULT(freqMap, currentChar, 0) + 1

        // Step 3: Shrink window from left while window state is invalid
        WHILE isInvalid(freqMap, k):
            leftChar = s[low]
            freqMap[leftChar] = freqMap[leftChar] - 1

            IF freqMap[leftChar] == 0:
                DELETE freqMap[leftChar]

            low = low + 1

        // Step 4: Record answer once window state is valid
        IF isValid(freqMap, k):
            windowLen = (high - low) + 1
            maxLen = MAX(maxLen, windowLen)

    RETURN maxLen
END FUNCTION
\`\`\``,
      },
      {
        id: 'complexity-proof',
        title: '2. Time Complexity Analysis: Why Variable Window is O(n)',
        content: `A common misconception is that a \`while\` loop nested inside a \`for\` loop results in **O(n²)** time complexity.

- **high pointer** — Advances from index \`0\` to \`n - 1\` **exactly n times**.
- **low pointer** — Only moves forward (never resets back to \`0\`) and travels **at most n steps** across the entire execution of the program.
- **Total Operations** — **O(n) amortized time complexity**.

> **Why amortized?** Even though the inner \`while\` loop can run many times for a single \`high\` iteration, across the entire algorithm the total work done by \`low\` is bounded by \`n\`. So combined time is \`O(n)\` — not \`O(n²)\`.`,
      },
      {
        id: 'problem-statement',
        title: '3. Problem Statement',
        content: `Given a string \`s\` and an integer \`K\`, find the length of the **longest substring** that contains **exactly K unique (distinct) characters**.`,
      },
      {
        id: 'key-logic',
        title: '4. Key Logic & Pattern Translation',
        content: `- **Window Information** — A Hash Map stores the character frequencies in the current window. The **size of the Hash Map** (\`len(freq_map)\`) represents the **number of distinct characters** in the window.
- **Invalid State** — When \`len(freq_map) > K\`, there are **too many distinct characters**.
- **Shrink Trigger** — \`while len(freq_map) > K\`, shrink the window from the left (\`low++\`) until distinct count drops back to \`K\`.
- **Record Answer** — Update \`max_len = max(max_len, high - low + 1)\` whenever \`len(freq_map) == K\`.`,
      },
      {
        id: 'pseudocode',
        title: '5. Pseudocode & Complexity',
        content: `\`\`\`text
FUNCTION longestKSubstr(s, k):
    len = LENGTH(s)
    count = 0
    uniqueCount = EMPTY_MAP()        // character -> frequency
    low = 0
    high = 0

    WHILE high < len:
        INCREMENT uniqueCount[s[high]] BY 1

        IF SIZE(uniqueCount) <= k:
            longestKWord = (high - low) + 1
            IF count < longestKWord:
                count = longestKWord
            high = high + 1

        WHILE SIZE(uniqueCount) > k:
            DECREMENT uniqueCount[s[low]] BY 1

            IF uniqueCount[s[low]] == 0:
                REMOVE s[low] FROM uniqueCount
                high = high + 1

            low = low + 1

    IF SIZE(uniqueCount) == k:
        RETURN count
    ELSE:
        RETURN -1
END FUNCTION
\`\`\`

- **Time Complexity: O(n)** — amortized (see Section 2 for proof)
- **Space Complexity: O(K)** — Hash Map holds at most \`K\` distinct characters`,
      },
      {
        id: 'summary-matrix',
        title: '6. Summary Comparison Matrix',
        content: `| Problem | Constraint Type | Valid Window State | Shrink Condition (\`while\`) | Time | Space |
|---|---|---|---|---|---|
| **K Distinct Characters** | Exactly \`K\` unique | \`len(map) == K\` | \`len(map) > K\` | O(n) | O(K) |
| **Fruit Into Baskets** | At most 2 unique | \`len(map) <= 2\` | \`len(map) > 2\` | O(n) | O(1) |
| **No Repeat Substring** | All unique (0 duplicates) | \`len(map) == window_len\` | \`len(map) < window_len\` | O(n) | O(min(n, m)) |

> \`m\` = alphabet size (e.g., 26 for lowercase letters, 52 for mixed case).`,
      },
    ],
  },

  // ============================================================
  // ALGORITHM-LEVEL NOTES: Fruit Into Baskets
  // ============================================================
  {
    categoryId: 'sliding-window',
    algorithmId: 'fruit-into-baskets',
    title: 'Fruit Into Baskets — Study Notes',
    lastUpdated: '2025-12-22',
    sections: [
      {
        id: 'framework',
        title: '1. Universal Template for Variable-Size Sliding Window',
        content: `In **variable-size window** problems, the window length is **not fixed** beforehand; it expands and shrinks dynamically based on problem constraints.

### The 4-Step Operational Framework

1. **Initialize Pointers & State** — Set \`low = 0\` and \`high = 0\`. Use a **Hash Map** to track character/element frequencies representing the window's state.
2. **Expand Window (high++)** — Advance \`high\` through the string/array. Include \`s[high]\` into the frequency hash map.
3. **Shrink Window (while invalid state)** — If the state **violates** the problem condition, shrink the window from the left:
   - Decrement frequency of \`s[low]\` in the hash map (remove the key if frequency hits 0).
   - Advance \`low++\`.
   - Repeat inside a \`while\` loop until the window state becomes **valid** again.
4. **Record Result** — Once valid, update the maximum or minimum window length (\`high - low + 1\`) in your result variable.

### Universal Pseudocode

\`\`\`text
FUNCTION variableSlidingWindow(s, k):
    // Step 1: Initialize window pointers, state map, and answer
    low = 0
    maxLen = 0
    freqMap = EMPTY_MAP()

    // Expand right boundary (high) one element at a time
    FOR high = 0 TO LENGTH(s) - 1:

        // Step 2: Include incoming element into current window
        currentChar = s[high]
        freqMap[currentChar] = GET_OR_DEFAULT(freqMap, currentChar, 0) + 1

        // Step 3: Shrink window from left while window state is invalid
        WHILE isInvalid(freqMap, k):
            leftChar = s[low]
            freqMap[leftChar] = freqMap[leftChar] - 1

            IF freqMap[leftChar] == 0:
                DELETE freqMap[leftChar]

            low = low + 1

        // Step 4: Record answer once window state is valid
        IF isValid(freqMap, k):
            windowLen = (high - low) + 1
            maxLen = MAX(maxLen, windowLen)

    RETURN maxLen
END FUNCTION
\`\`\``,
      },
      {
        id: 'complexity-proof',
        title: '2. Time Complexity Analysis: Why Variable Window is O(n)',
        content: `A common misconception is that a \`while\` loop nested inside a \`for\` loop results in **O(n²)** time complexity.

- **high pointer** — Advances from index \`0\` to \`n - 1\` **exactly n times**.
- **low pointer** — Only moves forward (never resets back to \`0\`) and travels **at most n steps** across the entire execution of the program.
- **Total Operations** — **O(n) amortized time complexity**.

> **Why amortized?** Even though the inner \`while\` loop can run many times for a single \`high\` iteration, across the entire algorithm the total work done by \`low\` is bounded by \`n\`. So combined time is \`O(n)\` — not \`O(n²)\`.`,
      },
      {
        id: 'story-translation',
        title: '3. Real-World Story vs. Pattern Translation',
        content: `### Problem Story (Amazon Interview Question)

You are visiting a farm with fruit trees arranged in a line. You have **2 baskets**, and each basket can hold only **one type of fruit**. You must pick fruits **consecutively from left to right**. What is the **maximum number of fruits** you can collect?

### Pattern Translation

> "Find the length of the longest **contiguous subarray** containing **at most 2 distinct elements**."`,
      },
      {
        id: 'differences',
        title: '4. Differences from "Longest Substring with K Uniques"',
        content: `1. **Target Distinct Limit** — \`K = 2\` (since there are 2 baskets).
2. **Condition** — Requires **at most 2 distinct types** (\`len(freq_map) <= 2\`), meaning 1 or 2 distinct types are **both valid**.
3. **No \`if\` Check Needed for Recording** — Since any window with \`len(freq_map) <= 2\` is valid, you can record the max length on **every iteration** after the \`while\` shrink loop finishes.`,
      },
      {
        id: 'pseudocode',
        title: '5. Pseudocode & Complexity',
        content: `\`\`\`text
FUNCTION totalFruit(fruits):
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

    RETURN count
\`\`\`

- **Time Complexity: O(n)** — amortized (see Section 2 for proof)
- **Space Complexity: O(1)** — Hash Map holds at most **3 entries** during expansion (before shrink), at most **2** after shrink. \`K = 2\` is fixed, so space is constant.`,
      },
      {
        id: 'summary-matrix',
        title: '6. Summary Comparison Matrix',
        content: `| Problem | Constraint Type | Valid Window State | Shrink Condition (\`while\`) | Time | Space |
|---|---|---|---|---|---|
| **K Distinct Characters** | Exactly \`K\` unique | \`len(map) == K\` | \`len(map) > K\` | O(n) | O(K) |
| **Fruit Into Baskets** | At most 2 unique | \`len(map) <= 2\` | \`len(map) > 2\` | O(n) | O(1) |
| **No Repeat Substring** | All unique (0 duplicates) | \`len(map) == window_len\` | \`len(map) < window_len\` | O(n) | O(min(n, m)) |

> \`m\` = alphabet size (e.g., 26 for lowercase letters, 52 for mixed case).`,
      },
    ],
  },

  // ============================================================
  // ALGORITHM-LEVEL NOTES: Longest Substring Without Repeating Characters
  // ============================================================
  {
    categoryId: 'sliding-window',
    algorithmId: 'longest-substring-no-repeat',
    title: 'Longest Substring Without Repeating Characters — Study Notes',
    lastUpdated: '2025-12-22',
    sections: [
      {
        id: 'framework',
        title: '1. Universal Template for Variable-Size Sliding Window',
        content: `In **variable-size window** problems, the window length is **not fixed** beforehand; it expands and shrinks dynamically based on problem constraints.

### The 4-Step Operational Framework

1. **Initialize Pointers & State** — Set \`low = 0\` and \`high = 0\`. Use a **Hash Map** to track character/element frequencies representing the window's state.
2. **Expand Window (high++)** — Advance \`high\` through the string/array. Include \`s[high]\` into the frequency hash map.
3. **Shrink Window (while invalid state)** — If the state **violates** the problem condition, shrink the window from the left:
   - Decrement frequency of \`s[low]\` in the hash map (remove the key if frequency hits 0).
   - Advance \`low++\`.
   - Repeat inside a \`while\` loop until the window state becomes **valid** again.
4. **Record Result** — Once valid, update the maximum or minimum window length (\`high - low + 1\`) in your result variable.

### Universal Pseudocode

\`\`\`text
FUNCTION variableSlidingWindow(s, k):
    // Step 1: Initialize window pointers, state map, and answer
    low = 0
    maxLen = 0
    freqMap = EMPTY_MAP()

    // Expand right boundary (high) one element at a time
    FOR high = 0 TO LENGTH(s) - 1:

        // Step 2: Include incoming element into current window
        currentChar = s[high]
        freqMap[currentChar] = GET_OR_DEFAULT(freqMap, currentChar, 0) + 1

        // Step 3: Shrink window from left while window state is invalid
        WHILE isInvalid(freqMap, k):
            leftChar = s[low]
            freqMap[leftChar] = freqMap[leftChar] - 1

            IF freqMap[leftChar] == 0:
                DELETE freqMap[leftChar]

            low = low + 1

        // Step 4: Record answer once window state is valid
        IF isValid(freqMap, k):
            windowLen = (high - low) + 1
            maxLen = MAX(maxLen, windowLen)

    RETURN maxLen
END FUNCTION
\`\`\``,
      },
      {
        id: 'complexity-proof',
        title: '2. Time Complexity Analysis: Why Variable Window is O(n)',
        content: `A common misconception is that a \`while\` loop nested inside a \`for\` loop results in **O(n²)** time complexity.

- **high pointer** — Advances from index \`0\` to \`n - 1\` **exactly n times**.
- **low pointer** — Only moves forward (never resets back to \`0\`) and travels **at most n steps** across the entire execution of the program.
- **Total Operations** — **O(n) amortized time complexity**.

> **Why amortized?** Even though the inner \`while\` loop can run many times for a single \`high\` iteration, across the entire algorithm the total work done by \`low\` is bounded by \`n\`. So combined time is \`O(n)\` — not \`O(n²)\`.`,
      },
      {
        id: 'problem-insight',
        title: '3. Problem Statement & Core Insight',
        content: `**Goal** — Find the length of the **longest substring** with **no duplicate characters**.

**Core Insight** — A window has no duplicate characters **if and only if** every character inside it is unique.

### Validation Formula

\`\`\`text
Window is valid  ⟺  len(freq_map) == (high - low + 1)
\`\`\`

If \`len(freq_map) < (high - low + 1)\`, it **mathematically proves** that at least one character is **repeated** in the current window.`,
      },
      {
        id: 'shrink-logic',
        title: '4. Shrink Logic',
        content: `- **Shrink Trigger** — \`while len(freq_map) < (high - low + 1)\` (or equivalently, \`freq_map[s[high]] > 1\`), shrink from the left (\`low++\`).
- **Loop Guard** — Note the extra \`low < high\` condition in the pseudocode — ensures we never shrink past the current \`high\` (window can't become empty).
- **After Shrink** — Window's \`len(freq_map)\` equals its length → all characters unique.`,
      },
      {
        id: 'pseudocode',
        title: '5. Pseudocode & Complexity',
        content: `\`\`\`text
FUNCTION lengthOfLongestSubstring(s):
    len = LENGTH(s)
    count = 0
    uniqueCount = EMPTY_MAP()        // character -> frequency
    low = 0
    high = 0

    WHILE high < len:
        INCREMENT uniqueCount[s[high]] BY 1
        k = (high - low) + 1

        IF SIZE(uniqueCount) == k:
            IF count < k:
                count = k

        WHILE low < high AND SIZE(uniqueCount) < (high - low) + 1:
            rmChar = s[low]
            DECREMENT uniqueCount[rmChar] BY 1

            IF uniqueCount[rmChar] == 0:
                REMOVE rmChar FROM uniqueCount

            low = low + 1

        high = high + 1

    RETURN count
\`\`\`

> **Note on \`k\` in pseudocode:** Here \`k = high - low + 1\` is the **current window length**, NOT a target unique-count. The check \`SIZE(uniqueCount) == k\` means "all characters in window are unique" (no duplicates).

- **Time Complexity: O(n)** — amortized (see Section 2 for proof)
- **Space Complexity: O(min(n, m))** — where \`m\` is the alphabet size`,
      },
      {
        id: 'summary-matrix',
        title: '6. Summary Comparison Matrix',
        content: `| Problem | Constraint Type | Valid Window State | Shrink Condition (\`while\`) | Time | Space |
|---|---|---|---|---|---|
| **K Distinct Characters** | Exactly \`K\` unique | \`len(map) == K\` | \`len(map) > K\` | O(n) | O(K) |
| **Fruit Into Baskets** | At most 2 unique | \`len(map) <= 2\` | \`len(map) > 2\` | O(n) | O(1) |
| **No Repeat Substring** | All unique (0 duplicates) | \`len(map) == window_len\` | \`len(map) < window_len\` | O(n) | O(min(n, m)) |

> \`m\` = alphabet size (e.g., 26 for lowercase letters, 52 for mixed case).`,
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