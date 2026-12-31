import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar/Navbar';
import { HomePage } from './pages/HomePage';
import { PuzzleWallPage } from './pages/PuzzleWallPage';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/puzzle-wall" element={<PuzzleWallPage />} />
      </Routes>
    </>
  );
}
