import { Link, useParams, Navigate } from 'react-router-dom';
import { findCategory } from '../data/algorithms';
import { getNotesByCategory } from '../data/notes'; 

const difficultyColors: Record<string, string> = {
  Easy: 'bg-green-500/20 text-green-400 border border-green-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  Hard: 'bg-red-500/20 text-red-400 border border-red-500/30',
};

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = categoryId ? findCategory(categoryId) : undefined;
  const hasNotes = category ? getNotesByCategory(category.id) !== undefined : false;

  if (!category) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="max-w-6xl mx-auto p-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
          <Link to="/" className="hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-200">{category.name}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-4xl">{category.icon}</span>
            <h1 className="text-3xl font-bold">{category.name}</h1>
          </div>
          <p className="text-gray-400 max-w-2xl">{category.description}</p>
        </header>

        {/* Study Notes Callout */}
        {hasNotes && (
          <Link
            to={`/category/${category.id}/notes`}
            className="block mb-8 group"
          >
            <div className="flex items-center gap-4 p-5 bg-linear-to-r from-blue-600/15 via-purple-600/15 to-pink-600/15 border border-blue-500/30 hover:border-blue-500 rounded-xl transition-all hover:shadow-xl hover:shadow-blue-500/10">
              <div className="text-4xl">📖</div>
              <div className="flex-1">
                <div className="font-bold text-lg group-hover:text-blue-400 transition-colors">
                  Study Notes
                </div>
                <div className="text-sm text-gray-400">
                  Full theory, pseudocode, comparison matrix, and decision flowchart — GfG-style
                </div>
              </div>
              <span className="text-blue-400 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                Read →
              </span>
            </div>
          </Link>
        )}

        {/* Algorithms Grid */}
        {category.algorithms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {category.algorithms.map((algo) => (
              <Link
                key={algo.id}
                to={`/category/${category.id}/algorithm/${algo.id}`}
                className="group bg-gray-800/60 hover:bg-gray-800 rounded-xl p-5 border border-gray-700 hover:border-blue-500 transition-all hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-lg font-bold group-hover:text-blue-400 transition-colors">
                    {algo.name}
                  </h3>
                  {algo.difficulty && (
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${difficultyColors[algo.difficulty]}`}
                    >
                      {algo.difficulty}
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  {algo.shortDescription}
                </p>
                <span className="text-blue-400 text-sm inline-block group-hover:translate-x-1 transition-transform">
                  Visualize →
                </span>
              </Link>
            ))}
          </div>
        ) : !hasNotes ? (
          <div className="text-center text-gray-500 py-16 bg-gray-800/40 rounded-xl border border-dashed border-gray-700">
            Iss category me abhi koi algorithm add nahi hua.
          </div>
        ) : null}

        <div className="mt-10">
          <Link
            to="/"
            className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}