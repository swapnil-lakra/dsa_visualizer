# DSA Visualizer

> Interactive visualizations for Data Structures & Algorithms — learn by seeing algorithms run step-by-step.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)


![Demo](./src/assets/demo.gif)

## Why this project?

Reading an algorithm in a book is one thing — *watching* it run, step by step, with the exact state at every iteration is another. This project is my attempt at making DSA intuitive through clean, interactive visualizations.

## Features

- 🎬 **Step-by-step playback** — Play, pause, next, previous, reset — full control over the animation.
- ⚡ **Speed control** — Slow down to 200ms or speed up to 2000ms per step.
- 🎯 **Custom inputs** — Bring your own array and target — watch the algorithm run on *your* data.
- 📝 **Pseudocode reference** — Every algorithm shows its pseudocode alongside the visualization.
- 🎨 **Color-coded states** — Pointers, active elements, writes, and results each have distinct colors.
- 📱 **Responsive** — Works cleanly on desktop, tablet, and mobile.
- 🧩 **Scalable architecture** — Adding a new algorithm is a ~10-line change (see below).
- 📖 **Study Notes** — GeeksforGeeks-style notes at category, algorithm, and concept level — theory, decision flowchart, pseudocode, comparison matrix, TOC navigation, and reading time.

## Algorithms Implemented

### Fundamentals

| Topic | Notes |
|---|---|
| [Mastering Time Complexity](./src/data/notes.ts) | Operations benchmark, input-size → complexity mapping, mathematical rules, code patterns, verification tips |


### Two Pointers

| Algorithm | Difficulty | Approach | Complexity |
|---|---|---|---|
| [Two Sum (Sorted Array)](./src/visualizers/two-pointers/TwoSum.tsx) | Easy | Opposite-end pointers | O(n) time, O(1) space |
| [Remove Duplicates from Sorted Array](./src/visualizers/two-pointers/RemoveDuplicatesFromSortedArray.tsx) | Easy | Slow / fast pointers | O(n) time, O(1) space |
| [Squares of a Sorted Array](./src/visualizers/two-pointers/SquaresOfSortedArray.tsx) | Easy | Opposite-end pointers, right-to-left fill | O(n) time, O(n) space |
| [3Sum (Triplet Sum to Zero)](./src/visualizers/two-pointers/ThreeSum.tsx) | Medium | Outer loop + inner two pointers, duplicate skipping | O(n²) time, O(1) space |
| [3Sum Closest](./src/visualizers/two-pointers/ThreeSumClosest.tsx) | Medium | Outer loop + inner two pointers, best-diff tracking | O(n²) time, O(1) space |

> More categories (Sliding Window, Binary Search, Dynamic Programming, Graphs) are on the roadmap.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | **React 18** + **TypeScript** |
| Routing | **React Router v6** |
| Styling | **Tailwind CSS** |
| Markdown | **react-markdown** + **remark-gfm** |
| Styling (prose) | **@tailwindcss/typography** |
| Build | **Vite** |
| State | **React Hooks** (no external state lib needed) |

## Architecture Highlights

- **Step-generator pattern** — Each algorithm has a pure `generateSteps()` function that pre-computes the entire animation timeline. The UI just renders `steps[currentStep]`. This means:
  - Instant `Previous` / `Next` navigation (no re-computation)
  - Easy to test — `generateSteps()` is a pure function
  - Easy to add new algorithms — implement the same pattern

- **Registry-based routing** — All algorithms live in [`src/data/algorithms.ts`](./src/data/algorithms.ts). Adding a new algorithm is:
  1. Create a visualizer component
  2. Add an entry to the registry
  3. Done — routes, home page, and category page all update automatically.

- **Data-driven notes** — Study notes live as markdown in [`src/data/notes.ts`](./src/data/notes.ts), keyed by category ID and optionally by algorithm ID. Adding notes for a new category *or* a specific algorithm is a single data entry — the routes, pages, and conditional UI all update automatically.

- **Lazy-loaded notes** — `NotesPage` and its `react-markdown` dependency chain (~140 kB) are code-split via `React.lazy` and loaded only on notes routes. Vendor chunks (`react-vendor`, `markdown-vendor`) are split separately for better browser caching.

## Getting Started

```bash
# Clone
git clone https://github.com/swapnil-lakra/dsa_visualizer.git
cd dsa_visualizer

# Install
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```text
src/
├── App.tsx                          # Router setup
├── assets/
│   └── demo.gif                     # README preview GIF
├── data/
│   ├── algorithms.ts                # Central algorithm registry
│   └── notes.ts                     # Study notes content store
├── pages/
│   ├── HomePage.tsx                 # Category grid
│   ├── CategoryPage.tsx             # Algorithms in a category
│   ├── VisualizerPage.tsx           # Individual algorithm player
│   └── NotesPage.tsx                # Study notes renderer
└── visualizers/
    └── two-pointers/
        ├── TwoSum.tsx
        ├── RemoveDuplicatesFromSortedArray.tsx
        ├── SquaresOfSortedArray.tsx
        ├── ThreeSum.tsx
        └── ThreeSumClosest.tsx
```

## Adding a New Algorithm

1. **Create** `src/visualizers/<category>/MyAlgorithm.tsx` following the step-generator pattern (e.g. `src/visualizers/two-pointers/ThreeSum.tsx`)

2. **Register** it in `src/data/algorithms.ts`:

```ts
{
  id: 'my-algorithm',
  name: 'My Algorithm',
  shortDescription: '...',
  difficulty: 'Medium',
  component: MyAlgorithmVisualizer,
}
```

3. **Done** — it appears on the category page automatically.

## Roadmap

**Done**
- [x] Two Pointers category
  - [x] Two Sum (Sorted Array)
  - [x] Remove Duplicates from Sorted Array
  - [x] Squares of a Sorted Array
  - [x] 3Sum (Triplet Sum to Zero)
  - [x] 3Sum Closest
- [x] Study Notes section — markdown-driven, GfG-style
- [x] Algorithm-level notes for 3Sum and 3Sum Closest

**Upcoming**
- [ ] Sliding Window category — Max Sum Subarray of size K, Longest Substring Without Repeating Characters
- [ ] Binary Search category — Classic BS, Lower/Upper Bound, Rotated Array
- [ ] Dynamic Programming — with table visualization
- [ ] Graph algorithms — BFS, DFS with node-edge visualization
- [ ] Sorting algorithms — Bubble, Insertion, Selection, Merge, Quick (bar animation)
- [ ] "Jump to step" input control
- [ ] Live deployed demo (Vercel)

## Contributing

Suggestions and PRs are welcome. If you'd like a new algorithm visualized, open an issue with the algorithm name and pseudocode.

## License

MIT — see [LICENSE](./LICENSE) for details.

## Connect

- **Swapnil Lakra** — [LinkedIn](https://www.linkedin.com/in/swapnil-lakra/) 
