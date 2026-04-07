import React from 'react';

const BindingSpirals = () => {
  return (
    <div className="absolute -top-4 left-0 right-0 flex justify-around px-12 pointer-events-none z-[100]">
      {Array.from({ length: 12 }).map((_, i) => (
        <div 
          key={i} 
          className="w-2.5 h-8 bg-gradient-to-b from-slate-500 via-slate-400 to-slate-200 rounded-full shadow-lg border-x border-black/5" 
        />
      ))}
    </div>
  );
};

export default React.memo(BindingSpirals);