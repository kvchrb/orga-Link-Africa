import React from 'react';

export function Button({ children, type = 'button', size = 'md', variant = 'primary', className = '', ...props }) {
  const baseStyles = 'px-4 py-2 rounded-xl font-semibold focus:outline-none transition-colors';
  const sizeStyles = size === 'lg' ? 'text-lg py-3' : 'text-base py-2';
  const variantStyles = variant === 'secondary'
    ? 'bg-orange-400 text-white hover:bg-orange-500'
    : 'bg-primary text-primary-foreground hover:bg-primary/80';

  return (
    <button
      type={type}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
