import React, { useEffect, useState } from 'react';
import { CatIllustration, MenuItemIllustration } from './CafeIllustrations';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackClassName?: string;
  catIllustrationId?: string;
  menuIllustrationId?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'pets',
  fallbackClassName = '',
  catIllustrationId,
  menuIllustrationId,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    if (catIllustrationId) {
      return (
        <div role="img" aria-label={alt} className={`overflow-hidden ${className}`}>
          <CatIllustration catId={catIllustrationId} className="w-full h-full object-cover" />
        </div>
      );
    }
    if (menuIllustrationId) {
      return (
        <div role="img" aria-label={alt} className={`overflow-hidden ${className}`}>
          <MenuItemIllustration id={menuIllustrationId} className="w-full h-full object-contain" />
        </div>
      );
    }
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-light-surface-container text-light-primary ${fallbackClassName || className}`}
      >
        <span className="material-symbols-outlined text-2xl" aria-hidden="true">
          {fallbackIcon}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
