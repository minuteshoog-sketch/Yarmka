
import React from 'react';

export const CurvedTopIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M0 10 C 20 25, 80 25, 100 10 L 100 0 L 0 0 Z" fill="currentColor" />
  </svg>
);