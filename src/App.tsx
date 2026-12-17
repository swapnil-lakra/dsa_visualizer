import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import VisualizerPage from './pages/VisualizerPage';

// NotesPage (and its react-markdown dependency) ko separate chunk me lazy-load karo
const NotesPage = lazy(() => import('./pages/NotesPage'));

function PageFallback() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
      <div className="text-gray-400 text-sm animate-pulse">
        Loading notes...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/category/:categoryId/notes" element={<NotesPage />} />
          <Route
            path="/category/:categoryId/algorithm/:algorithmId"
            element={<VisualizerPage />}
          />
          <Route
            path="/category/:categoryId/algorithm/:algorithmId/notes"
            element={<NotesPage />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}