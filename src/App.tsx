import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import VisualizerPage from './pages/VisualizerPage';
import NotesPage from './pages/NotesPage';

export default function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}