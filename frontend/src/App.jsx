import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  Upload, 
  Table as TableIcon, 
  Settings, 
  FileText, 
  AlertCircle,
  Download,
  Moon,
  Sun,
  LayoutDashboard
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import UploadSection from './components/UploadSection';
import FacturaTable from './components/FacturaTable';
import ErrorLogs from './components/ErrorLogs';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router>
      <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
        {/* Sidebar */}
        <aside className="fixed left-0 top-0 h-screen w-64 glass border-r border-slate-200 dark:border-slate-800 z-50 hidden md:block">
          <div className="p-6">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent flex items-center gap-2">
              <FileText className="text-blue-500" /> FacturaExtractor
            </h1>
          </div>
          
          <nav className="mt-6 px-4 space-y-2">
            <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
            <NavItem to="/upload" icon={<Upload size={20} />} label="Subir Facturas" />
            <NavItem to="/list" icon={<TableIcon size={20} />} label="Historial" />
            <NavItem to="/errors" icon={<AlertCircle size={20} />} label="Errores" />
          </nav>

          <div className="absolute bottom-6 w-full px-6">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex items-center gap-2 w-full p-3 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              <span>{isDarkMode ? 'Modo Claro' : 'Modo Oscuro'}</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="md:ml-64 p-4 md:p-8">
          <header className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold">Sistema de Extracción</h2>
              <p className="text-slate-500 dark:text-slate-400">Automatización de Caja Chica AI</p>
            </div>
          </header>

          <div className="animate-fade-in">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/upload" element={<UploadSection />} />
              <Route path="/list" element={<FacturaTable />} />
              <Route path="/errors" element={<ErrorLogs />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => `
        flex items-center gap-3 p-3 rounded-xl transition-all
        ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}
      `}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </NavLink>
  );
}

export default App;
