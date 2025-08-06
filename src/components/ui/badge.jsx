import React from 'react';

export function Badge({ children, color = 'bg-primary text-white', className = '', ...props }) {
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${color} ${className}`} {...props}>
      {children}
    </span>
  );
}
