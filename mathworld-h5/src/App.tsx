import { Routes, Route } from 'react-router-dom';
import HomePage from '@pages/HomePage';
import LevelPage from '@pages/LevelPage';
import ResultPage from '@pages/ResultPage';
import NotFoundPage from '@pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/level/:levelId" element={<LevelPage />} />
      <Route path="/result/:levelId" element={<ResultPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}