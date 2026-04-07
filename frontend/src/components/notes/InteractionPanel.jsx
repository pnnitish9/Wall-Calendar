import React from 'react';
import { BookOpen, MessageSquare, Trash2 } from 'lucide-react';
import NoteTab from './NoteTab';
import ColorPicker from './ColorPicker';

const InteractionPanel = ({ activeNoteTab, setActiveNoteTab, activeRangeId, activeRange, monthNote, setMonthNote, updateActiveRangeNote, updateActiveRangeColor, deleteRange, theme }) => {
  const isRangeTab = activeNoteTab === 'range';
  const currentText = isRangeTab ? (activeRange?.note || "") : monthNote;

  return (
    <div className="mb-6 bg-slate-50/60 rounded-2xl p-4 border border-slate-100/50 shadow-sm min-h-[140px]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-4">
          <NoteTab label="Memo" icon={BookOpen} isActive={activeNoteTab === 'month'} onClick={() => setActiveNoteTab('month')} themeText={theme.text} />
          <NoteTab label={activeRangeId ? 'Range' : 'Select'} icon={MessageSquare} isActive={isRangeTab} isDisabled={!activeRangeId} onClick={() => setActiveNoteTab('range')} themeText={theme.text} />
        </div>
        {activeRangeId && isRangeTab && (
          <button onClick={deleteRange} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
        )}
      </div>
      
      {activeRangeId && isRangeTab && <ColorPicker activeRangeColorName={activeRange?.color?.name} onColorSelect={updateActiveRangeColor} />}

      <textarea 
        value={currentText} 
        onChange={(e) => isRangeTab ? updateActiveRangeNote(e.target.value) : setMonthNote(e.target.value)} 
        placeholder="Write here..." 
        className="w-full h-16 bg-transparent border-none focus:ring-0 text-slate-800 font-semibold resize-none leading-6 placeholder:text-slate-300 px-2 mt-1 text-sm" 
        style={{ backgroundImage: 'linear-gradient(transparent, transparent 23px, #f1f5f9 23px)', backgroundSize: '100% 24px' }} 
        disabled={isRangeTab && !activeRangeId} 
      />
    </div>
  );
};

export default InteractionPanel;