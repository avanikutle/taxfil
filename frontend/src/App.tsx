import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Wizard from './pages/Wizard';
import Dashboard from './pages/Dashboard';

import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans">
        <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            TaxFil AY2026-27
          </div>
          <nav>
            <Link to="/login" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 mx-3 font-medium transition-colors">Login</Link>
            <Link to="/dashboard" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 mx-3 font-medium transition-colors">Dashboard</Link>
          </nav>
        </header>
        <main className="container mx-auto p-4 max-w-5xl">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Onboarding />} />
            <Route path="/wizard" element={<Wizard />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
