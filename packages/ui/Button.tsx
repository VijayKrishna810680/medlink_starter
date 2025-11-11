import React from 'react';

export function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button style={{ background: '#0EA5E9', color: '#fff', padding: '8px 16px', borderRadius: 4, border: 'none' }} {...props}>
      {children}
    </button>
  );
}
