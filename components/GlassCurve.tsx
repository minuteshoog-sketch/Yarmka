import React from 'react';

interface GlassCurveProps {
  position: 'top' | 'bottom';
}

const GlassCurve: React.FC<GlassCurveProps> = ({ position }) => {
  // A smoother, more elegant curve path
  const curvePath = "M0,100 C150,0 650,0 800,100 L800,0 L0,0 Z";
  
  return (
    <div
      className={`absolute left-0 w-full h-12 md:h-16 z-10 pointer-events-none overflow-hidden ${
        position === 'top' ? 'top-0' : 'bottom-0'
      }`}
    >
      <svg
        viewBox="0 0 800 100"
        preserveAspectRatio="none"
        className={`w-full h-full text-brand-glass/50 ${
          position === 'bottom' ? 'transform scale-x-[-1] scale-y-[-1]' : ''
        }`}
        style={{ filter: 'blur(3px)' }}
      >
        <path d={curvePath} fill="currentColor" />
      </svg>
    </div>
  );
};

export default GlassCurve;