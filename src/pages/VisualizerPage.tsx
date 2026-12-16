import { Link, useParams, Navigate } from 'react-router-dom';
import { findAlgorithm } from '../data/algorithms';
import { getNotesByCategory, getNotesByAlgorithm } from '../data/notes';

export default function VisualizerPage() {
  const { categoryId, algorithmId } = useParams();
  const found =
    categoryId && algorithmId
      ? findAlgorithm(categoryId, algorithmId)
      : undefined;

  if (!found) return <Navigate to="/" replace />;

  const { category, algorithm } = found;
  const Visualizer = algorithm.component;
  
  const algorithmNotes = getNotesByAlgorithm(category.id, algorithm.id);
  const categoryNotes = getNotesByCategory(category.id);
  const notesLink = algorithmNotes
    ? `/category/${category.id}/algorithm/${algorithm.id}/notes`
    : categoryNotes
    ? `/category/${category.id}/notes`
    : null;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="max-w-5xl mx-auto p-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/category/${category.id}`}
            className="hover:text-blue-400 transition-colors"
          >
            {category.name}
          </Link>
          <span>/</span>
          <span className="text-gray-200">{algorithm.name}</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-50">
              <h1 className="text-3xl font-bold mb-2">{algorithm.name}</h1>
              <p className="text-gray-400">{algorithm.shortDescription}</p>
            </div>
            {notesLink && (
              <Link
                to={notesLink}
                className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-blue-500 rounded-lg px-4 py-2 text-sm font-semibold text-gray-200 transition-all shrink-0"
              >
                📖 Study Notes
              </Link>
            )}
          </div>
        </header>

        {/* Render the visualizer */}
        <Visualizer />
      </div>
    </div>
  );
}