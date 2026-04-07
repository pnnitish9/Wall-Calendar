import React, { useState } from 'react';
import { Layers, Check, X } from 'lucide-react';
import { WALL_OPTIONS } from '../../constants/walls';

const WallSelector = ({ currentWall, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[200]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-white shadow-2xl flex items-center justify-center text-slate-600 hover:text-slate-900 border border-slate-100 transition-all active:scale-90 hover:rotate-12"
      >
        {isOpen ? <X size={20} /> : <Layers size={20} />}
      </button>

      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 border border-white w-56 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 px-1">Background Wall</p>
          <div className="flex flex-col gap-2">
            {WALL_OPTIONS.map((wall) => (
              <button
                key={wall.id}
                onClick={() => { onSelect(wall); setIsOpen(false); }}
                className={`flex items-center gap-3 p-2 rounded-xl transition-all hover:bg-white ${currentWall.id === wall.id ? 'bg-white ring-1 ring-slate-200' : ''}`}
              >
                <div 
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-cover bg-center shrink-0" 
                  style={wall.type === 'image' ? { backgroundImage: `url(${wall.value})` } : { backgroundColor: wall.value }}
                />
                <span className="text-xs font-bold text-slate-700 truncate">{wall.name}</span>
                {currentWall.id === wall.id && <Check size={14} className="ml-auto text-emerald-500" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WallSelector;