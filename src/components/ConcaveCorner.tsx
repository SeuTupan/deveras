import React from 'react';

interface ConcaveCornerProps {
  size?: number;
  fill?: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

/**
 * True inverted-radius concave SVG fillet so notched UI cutouts
 * merge seamlessly into the architectural outer bezel (Images 10 & 11).
 */
export const ConcaveCorner: React.FC<ConcaveCornerProps> = ({
  size = 28,
  fill = '#F5F5F7',
  position,
  className = '',
}) => {
  const rotation =
    position === 'top-right'
      ? 'rotate-0'
      : position === 'bottom-right'
      ? 'rotate-90'
      : position === 'bottom-left'
      ? 'rotate-180'
      : '-rotate-90';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none shrink-0 ${rotation} ${className}`}
      aria-hidden="true"
    >
      <path d="M28 0H0C15.464 0 28 12.536 28 28V0Z" fill={fill} />
    </svg>
  );
};
