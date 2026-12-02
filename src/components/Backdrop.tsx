import React from 'react';

interface BackdropProps {
  src?: string;
  opacity?: number;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Reusable light-themed backdrop component.
 * Provides a clean architectural surface (#fdfdfe) with subtle structural framing.
 */
export const Backdrop: React.FC<BackdropProps> = ({
  src = '/steel-construction-bg.jpg',
  opacity = 0.03,
  className = '',
  children,
}) => {
  return (
    <div className={`relative min-h-screen w-full overflow-x-clip bg-[#fdfdfe] text-[#0f172a] ${className}`}>
      {/* Subtle structural texture (subtle, non-intrusive) */}
      {src && opacity > 0 && (
        <div
          className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat mix-blend-multiply transition-opacity duration-300"
          style={{
            backgroundImage: `url(${src})`,
            opacity: opacity,
          }}
        />
      )}

      {/* Scrollable page content layer */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};
