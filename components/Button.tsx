'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Size variant of the button
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Button text content
   */
  children: React.ReactNode;
}

/**
 * Reusable Button component with size variants and smooth animations
 */
export const Button: React.FC<ButtonProps> = ({
  size = 'medium',
  children,
  className = '',
  ...props
}) => {
  // Size-based styling classes
  const sizeClasses = {
    small: 'px-4 py-2 text-sm h-8',
    medium: 'px-6 py-3 text-base h-10',
    large: 'px-8 py-4 text-lg h-12',
  };

  const baseClasses = `
    bg-blue-600
    text-white
    font-sans
    rounded
    text-center
    inline-flex
    items-center
    justify-center
    transition-all
    duration-300
    ease-in-out
    hover:scale-105
    hover:shadow-lg
    active:scale-95
    focus:outline-none
    focus:ring-2
    focus:ring-blue-400
    focus:ring-offset-2
    disabled:opacity-50
    disabled:cursor-not-allowed
    disabled:hover:scale-100
    disabled:hover:shadow-none
    cursor-pointer
  `.trim().replace(/\s+/g, ' ');

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${className}`.trim();

  return (
    <button
      className={combinedClasses}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

