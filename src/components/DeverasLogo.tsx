import React from 'react';

interface DeverasLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Official Deveras brand logo from deveras.org (local asset /deveras-logo.webp)
 */
export const DeverasLogo: React.FC<DeverasLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const heightClass = size === 'sm' ? 'h-6' : size === 'lg' ? 'h-10' : 'h-8';

  return (
    <img
      src="/deveras-logo.webp"
      alt="Deveras"
      className={`${heightClass} w-auto object-contain select-none ${className}`}
    />
  );
};
