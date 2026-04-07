import React from 'react';
import { Check } from 'lucide-react';

const RANGE_COLORS = [
  { name: 'Blue', bg: 'bg-blue-600', accent: 'bg-blue-50/70', text: 'text-blue-700' },
  { name: 'Emerald', bg: 'bg-emerald-600', accent: 'bg-emerald-50/70', text: 'text-emerald-700' },
  { name: 'Rose', bg: 'bg-rose-600', accent: 'bg-rose-50/70', text: 'text-rose-700' },
  { name: 'Amber', bg: 'bg-amber-500', accent: 'bg-amber-50/70', text: 'text-amber-700' },
  { name: 'Indigo', bg: 'bg-indigo-600', accent: 'bg-indigo-50/70', text: 'text-indigo-700' },
  { name: 'Slate', bg: 'bg-slate-700', accent: 'bg-slate-100/70', text: 'text-slate-800' },
];

const ColorPicker = ({ activeRangeColorName, onColorSelect }) => {
  return (
    <div className="flex gap-2.5 mb-4 items-center px-4">
      <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400 mr-2">
        Marker Color:
      </span>
      {RANGE_COLORS.map((color) => (
        <button 
          key={color.name} 
          onClick={(e) => onColorSelect(e, color)} 
          className={`w-5 h-5 rounded-full border-2 border-white ${color.bg} 
            transition-all hover:scale-125 shadow-sm flex items-center justify-center cursor-pointer 
            ${activeRangeColorName === color.name ? 'ring-2 ring-slate-400 ring-offset-1 scale-110' : ''}`}
        >
          {activeRangeColorName === color.name && (
            <Check size={10} className="text-white" />
          )}
        </button>
      ))}
    </div>
  );
};

export default ColorPicker;