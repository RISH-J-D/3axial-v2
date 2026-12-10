import React from 'react';
import { useSiteConfig } from '../cms/SiteConfigContext';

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
  src,
  opacity,
  className = '',
  children,
}) => {
  const { config } = useSiteConfig();
  const { design } = config;
  const resolvedSrc = src === undefined || src === '/steel-construction-bg.webp' ? design.backdropImage : src;
  const resolvedOpacity = opacity ?? design.backdropOpacity;

  return (
    <div
      style={{ backgroundColor: design.pageBg }}
      className={`relative min-h-screen w-full overflow-x-clip text-[#0f172a] ${className}`}
    >
      {/* Subtle structural texture (controlled from Admin) */}
      {design.showBackdropTexture && resolvedSrc && resolvedOpacity > 0 && (
        <div
          className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat mix-blend-multiply transition-opacity duration-300"
          style={{
            backgroundImage: `url(${resolvedSrc})`,
            opacity: resolvedOpacity,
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
