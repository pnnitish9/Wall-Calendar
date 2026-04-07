import React from 'react';

const IconButton = ({ 
  icon: Icon, 
  onClick, 
  className = "", 
  variant = "ghost", 
  size = 20,
  disabled = false 
}) => {
  const baseStyles = "p-2 rounded-full transition-all active:scale-90 flex items-center justify-center border";
  
  const variants = {
    ghost: "bg-transparent border-transparent text-slate-400 hover:text-slate-800",
    blur: "bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/30",
    solid: "bg-white shadow-md border-slate-100 text-slate-600 hover:bg-slate-50"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${disabled ? 'opacity-50' : ''} ${className}`}
    >
      <Icon size={size} />
    </button>
  );
};

export default IconButton;