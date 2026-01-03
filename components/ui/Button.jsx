// components/Button.jsx
'use client'

import React from 'react';
import { useTheme } from '@/provider/ThemeProvider';

export const Button = ({ 
  children, 
  onClick, 
  variant = '',
  size = '',
  className = '', 
  style, 
  disabled = false,
  fullWidth = false,
  ...props 
}) => {
  const { colors } = useTheme();

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const variantStyles = {
    primary: { backgroundColor: colors.primary, color: colors.background },
    secondary: { backgroundColor: colors.secondary, color: colors.background },
    accent: { backgroundColor: colors.accent, color: colors.text },
    outline: { 
      backgroundColor: 'transparent', 
      border: `2px solid ${colors.secondary}`,
      color: colors.secondary
    }
  };

  return (
    <button 
      className={`
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        rounded-lg font-semibold transition-all 
        ${disabled 
          ? 'opacity-50 cursor-not-allowed' 
          : 'cursor-pointer hover:scale-105 active:scale-95'
        } 
        ${className}
      `}
      style={{
        ...variantStyles[variant],
        ...style
      }}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
      {...props}
    >
      {children}
    </button>
  );
};