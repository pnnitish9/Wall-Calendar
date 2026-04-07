import React from 'react';

const NoteTab = ({ id, label, icon: Icon, isActive, isDisabled, onClick, themeText }) => {
  return (
    <button 
      onClick={onClick} 
      disabled={isDisabled}
      className={`flex items-center gap-2 text-[11px] font-black uppercase tracking-widest transition-all 
        ${isActive ? themeText : 'text-slate-400 hover:text-slate-600'} 
        ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
    >
      <Icon size={16} /> 
      <span>{label}</span>
    </button>
  );
};

export default NoteTab;