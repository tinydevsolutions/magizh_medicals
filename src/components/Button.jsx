import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-8 py-4 text-xs uppercase tracking-[0.2em] font-body transition-all duration-300 inline-block";
  const variants = {
    primary: "bg-terracotta text-ivory hover:bg-terracotta/90",
    secondary: "bg-sage text-ivory hover:bg-sage/90",
    outline: "border border-terracotta text-terracotta hover:bg-terracotta hover:text-ivory",
    ghost: "text-gray-600 hover:text-terracotta",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
