import { Link } from 'react-router-dom';
import { categories } from '../data/algorithms';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="max-w-6xl mx-auto p-6">
        {/* Hero */}
        <header className="text-center mb-14 pt-8">
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            DSA Visualizer
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Algorithms ko step-by-step visualize karo, samjho, aur practice
            karo. Har algorithm ka interactive playback with speed control.
          </p>
        </header>

        {/* Categories Grid */}
        <section>
          <h2 className="text-sm uppercase tracking-wider text-gray-500 mb-4 font-semibold">
            Algorithm Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="group bg-gray-800/60 hover:bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {cat.description}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    {cat.algorithms.length} algorithm
                    {cat.algorithms.length !== 1 ? 's' : ''}
                  </span>
                  <span className="text-blue-400 inline-block group-hover:translate-x-1 transition-transform">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <footer className="text-center text-gray-500 text-sm mt-16 pb-6">
          More categories coming soon: Sliding Window, Binary Search, DP, Graphs...
        </footer>
      </div>
    </div>
  );
}