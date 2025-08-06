export function CardHeader({ children, className = '', ...props }) {
  return (
    <div className={`px-4 pt-4 pb-2 font-semibold text-lg ${className}`} {...props}>
      {children}
    </div>
  );
}
import React from 'react';

export function Card({ children, className = '', style = {}, ...props }) {
  return (
    <div className={`rounded-2xl bg-white shadow-sm ${className}`} style={style} {...props}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = '', ...props }) {
  return (
    <div className={`p-4 ${className}`} {...props}>
      {children}
    </div>
  );
}
