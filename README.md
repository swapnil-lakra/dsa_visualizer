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

## Algorithms Implemented

### Two Pointers

| Algorithm | Difficulty | Complexity |
|---|---|---|
| [Two Sum (Sorted Array)](./src/visualizers/TwoSumTwoPointersVisualizer.tsx) | Easy | O(n) time, O(1) space |
| [Remove Duplicates from Sorted Array](./src/visualizers/RemoveDuplicatesVisualizer.tsx) | Easy | O(n) time, O(1) space |

> More categories (Sliding Window, Binary Search, Dynamic Programming, Graphs) are on the roadmap.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | **React 18** + **TypeScript** |
| Routing | **React Router v6** |
| Styling | **Tailwind CSS** |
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
├── data/
│   └── algorithms.ts                # Central algorithm registry
├── pages/
│   ├── HomePage.tsx                 # Category grid
│   ├── CategoryPage.tsx             # Algorithms in a category
│   └── VisualizerPage.tsx           # Individual algorithm player
└── visualizers/
    ├── TwoSumTwoPointersVisualizer.tsx
    └── RemoveDuplicatesVisualizer.tsx
```

## Adding a New Algorithm

1. **Create** `src/visualizers/MyAlgorithmVisualizer.tsx` following the step-generator pattern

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

## License

MIT — see [LICENSE](./LICENSE) for details.

## Connect

- **Swapnil Lakra** — [LinkedIn](https://www.linkedin.com/in/swapnil-lakra/) 




