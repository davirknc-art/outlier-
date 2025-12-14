import React, { useState } from 'react';
import { Landing } from './components/Landing';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white font-sans overflow-x-hidden">
      {/* Dynamic Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
         <div className="absolute top-[-10%] left-[-10%] w-[80%] md:w-[50%] h-[50%] bg-blue-900/10 md:bg-blue-900/20 rounded-full blur-[100px] animate-orb-float"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[80%] md:w-[50%] h-[50%] bg-purple-900/10 md:bg-purple-900/20 rounded-full blur-[100px] animate-orb-float" style={{ animationDelay: '-5s' }}></div>
         <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-indigo-900/10 rounded-full blur-[80px] animate-orb-float" style={{ animationDelay: '-10s' }}></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 flex justify-between items-center opacity-0 animate-enter-smooth">
        <div 
            className="text-xl md:text-2xl font-black tracking-tighter cursor-pointer flex items-center gap-2 hover:scale-105 transition-transform duration-300"
            onClick={() => setView('landing')}
        >
            <div className="w-2 md:w-3 h-2 md:h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">VIRALFORGE</span>
        </div>
        {view === 'landing' && (
            <button 
                onClick={() => setView('app')}
                className="group text-xs md:text-sm font-bold text-gray-400 hover:text-white transition-all uppercase tracking-widest relative overflow-hidden px-4 py-2 rounded-full hover:bg-white/5"
            >
                Entrar
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
            </button>
        )}
      </nav>

      {/* Main Content with Transition */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {view === 'landing' ? (
          <Landing onStart={() => setView('app')} />
        ) : (
          <Dashboard />
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-gray-600 text-[10px] md:text-xs uppercase tracking-widest opacity-0 animate-enter-delayed delay-500">
        &copy; 2024 ViralForge AI. Retenção é poder.
      </footer>
    </div>
  );
}