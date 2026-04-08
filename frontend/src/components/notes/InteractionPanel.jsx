import React from 'react';
import { BookOpen, MessageSquare, Trash2 } from 'lucide-react';
import NoteTab from './NoteTab';
import ColorPicker from './ColorPicker';

const InteractionPanel = ({ activeNoteTab, setActiveNoteTab, activeRangeId, activeRange, monthNote, setMonthNote, updateActiveRangeNote, updateActiveRangeColor, deleteRange, theme }) => {
  const isRangeTab = activeNoteTab === 'range';
  const currentText = isRangeTab ? (activeRange?.note || "") : monthNote;

  return (
    <div className="mb-4 bg-slate-50/60 rounded-xl p-3 border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-2 gap-2">
        <div className="flex gap-2">
          <NoteTab label="Memo" icon={BookOpen} isActive={activeNoteTab === 'month'} onClick={() => setActiveNoteTab('month')} themeText={theme.text} />
          <NoteTab label="Range" icon={MessageSquare} isActive={isRangeTab} isDisabled={!activeRangeId} onClick={() => setActiveNoteTab('range')} themeText={theme.text} />
        </div>
        {activeRangeId && isRangeTab && (
          <button onClick={deleteRange} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
        )}
      </div>
      
      {/* Color picker height reserved to prevent jumping */}
      <div className="h-6 mb-1">
        {activeRangeId && isRangeTab && <ColorPicker activeRangeColorName={activeRange?.color?.name} onColorSelect={updateActiveRangeColor} />}
      </div>

      <textarea 
        value={currentText} 
        onChange={(e) => isRangeTab ? updateActiveRangeNote(e.target.value) : setMonthNote(e.target.value)} 
        placeholder="Write..." 
        className="w-full h-16 bg-transparent border-none focus:ring-0 text-slate-800 font-medium resize-none leading-6 placeholder:text-slate-300 px-1 text-xs overflow-y-auto custom-scrollbar" 
        style={{ 
          backgroundImage: 'linear-gradient(transparent, transparent 23px, #e2e8f0 23px)', 
          backgroundSize: '100% 24px',
          backgroundAttachment: 'local'
        }} 
        disabled={isRangeTab && !activeRangeId} 
      />
    </div>
  );
};

export default InteractionPanel;