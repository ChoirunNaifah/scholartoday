import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f0f4f8]">
        <Header /> 
        
        <main className="container mx-auto px-4 md:px-8 py-10 max-w-7xl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<PostDetail />} />
          </Routes>
        </main>

        <footer className="py-8 text-center text-gray-400 text-xs border-t bg-white/50 backdrop-blur-sm">
          &copy; 2026 ScholarsToday - Magang Selection Project
        </footer>
      </div>
    </Router>
  );
}

export default App;