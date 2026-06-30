import React, { useState } from 'react';
import LibrosSection from './components/LibrosSection';
import TalleresSection from './components/TalleresSection';
import './App.css';

const TABS = [
  { key: 'libros', label: 'Libros' },
  { key: 'talleres', label: 'Talleres' },
];

function App() {
  const [activeTab, setActiveTab] = useState();

  return (
    <div className="h-screen flex flex-col bg-black text-white font-sans overflow-hidden">
      <nav className="bg-primary py-3 px-6 h-16 flex-none flex items-center gap-6 z-50 shadow-2xl border-b-4 border-black/20">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded flex items-center justify-center -rotate-3">
            <span className="text-primary font-black text-xs uppercase italic">PW</span>
          </div>
          <h1 className="text-xl font-black uppercase italic tracking-tighter">
            PARCIAL <span className="text-black/50">II</span>
          </h1>
        </div>

        <div className="flex items-center gap-1 ml-8">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                px-5 py-1.5 text-[11px] font-black uppercase tracking-widest italic transition-all duration-200
                ${activeTab === tab.key
                  ? 'bg-black text-white'
                  : 'bg-black/20 text-white/70 hover:bg-black/40'}
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="ml-auto text-[10px] font-black uppercase tracking-[0.2em] opacity-80 hidden md:block">
          Catálogos // Programación Web II
        </div>
      </nav>

      <div className="grow flex overflow-hidden">
        {activeTab === 'libros' && <LibrosSection />}
        {activeTab === 'talleres' && <TalleresSection />}
      </div>
    </div>
  );
}

export default App;
