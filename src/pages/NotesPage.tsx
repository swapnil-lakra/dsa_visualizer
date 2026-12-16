import { Link, useParams, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { findCategory, findAlgorithm } from '../data/algorithms';
import {
  getNotesByCategory,
  getNotesByAlgorithm,
} from '../data/notes';

function getReadingTime(sections: { content: string }[]): number {
  const totalWords = sections
    .map((s) => s.content)
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(totalWords / 200));
}

export default function NotesPage() {
  const { categoryId, algorithmId } = useParams();
  const category = categoryId ? findCategory(categoryId) : undefined;

  if (!category) return <Navigate to="/" replace />;

  const algorithm = algorithmId
    ? findAlgorithm(category.id, algorithmId)?.algorithm
    : undefined;

  const notes = algorithmId
    ? getNotesByAlgorithm(category.id, algorithmId)
    : getNotesByCategory(category.id);

  // If algorithm notes don't exist, fall back to category notes
  if (algorithmId && !notes) {
    return <Navigate to={`/category/${category.id}/notes`} replace />;
  }

  // If algorithm ID doesn't exist, redirect to category page
  if (algorithmId && !algorithm) {
    return <Navigate to={`/category/${category.id}`} replace />;
  }

  // Notes not present at all — graceful empty state
  if (!notes) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100">
        <div className="max-w-4xl mx-auto p-6">
          <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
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
            <span className="text-gray-200">Notes</span>
          </nav>
          <div className="text-center text-gray-500 py-16 bg-gray-800/40 rounded-xl border border-dashed border-gray-700">
            Iss category ke liye abhi notes nahi hain.
          </div>
        </div>
      </div>
    );
  }

  const readingTime = getReadingTime(notes.sections);

  // Footer CTA target — algorithm notes go to that algorithm, category notes go to first algorithm
  const tryOutAlgorithm = algorithm || category.algorithms[0];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="max-w-6xl mx-auto p-6">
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
          {algorithm && (
            <>
              <span>/</span>
              <Link
                to={`/category/${category.id}/algorithm/${algorithm.id}`}
                className="hover:text-blue-400 transition-colors"
              >
                {algorithm.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-gray-200">Study Notes</span>
        </nav>

        {/* Header */}
        <header className="mb-10 pb-6 border-b border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">📖</span>
            <span className="text-sm uppercase tracking-wider text-blue-400 font-semibold">
              {algorithm ? 'Algorithm Notes' : 'Study Notes'}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            {notes.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
            <span>📅 Last updated: {notes.lastUpdated}</span>
            <span>⏱️ {readingTime} min read</span>
            <span>📑 {notes.sections.length} sections</span>
          </div>
        </header>

        {/* Layout: TOC sidebar + content */}
        <div className="flex gap-10">
          {/* TOC — desktop */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-6">
              <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3">
                Table of Contents
              </div>
              <nav className="space-y-1">
                {notes.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-sm text-gray-400 hover:text-blue-400 py-1.5 pl-3 border-l-2 border-gray-700 hover:border-blue-500 transition-colors"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* TOC — mobile */}
            <details className="lg:hidden mb-8 bg-gray-800 rounded-lg p-4">
              <summary className="cursor-pointer text-sm font-semibold text-gray-300">
                Table of Contents
              </summary>
              <nav className="mt-3 space-y-1">
                {notes.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-sm text-gray-400 hover:text-blue-400 py-1.5"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </details>

            <div className="space-y-14">
              {notes.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-6">
                  <h2 className="text-2xl font-bold mb-4 text-blue-400">
                    {section.title}
                  </h2>
                  <div className="prose prose-invert prose-slate max-w-none prose-headings:text-gray-100 prose-a:text-blue-400 prose-code:text-amber-300 prose-code:bg-gray-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-[''] prose-code:after:content-[''] prose-pre:bg-gray-900 prose-pre:border prose-pre:border-gray-700 prose-blockquote:border-l-blue-500 prose-blockquote:bg-blue-500/5 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r prose-strong:text-gray-100 prose-li:my-1">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {section.content}
                    </ReactMarkdown>
                  </div>
                </section>
              ))}
            </div>

            {/* Footer CTA */}
            <div className="mt-16 pt-8 border-t border-gray-800 flex flex-wrap gap-4 justify-between items-center">
              <Link
                to={
                  algorithm
                    ? `/category/${category.id}/algorithm/${algorithm.id}`
                    : `/category/${category.id}`
                }
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
              >
                ← Back to {algorithm ? algorithm.name : category.name}
              </Link>
              {tryOutAlgorithm && (
                <Link
                  to={`/category/${category.id}/algorithm/${tryOutAlgorithm.id}`}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-sm font-semibold transition-colors"
                >
                  Try it out — Visualize →
                </Link>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}