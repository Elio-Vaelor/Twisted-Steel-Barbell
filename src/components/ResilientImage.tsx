import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-lowest flex flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-sm bg-surface-container-high border border-outline-variant flex items-center justify-center text-secondary">
          <Dumbbell className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="font-mono text-label-sm uppercase tracking-wider text-on-surface-variant">
          {fallbackLabel ?? 'Twisted Steel Barbell'}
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
}
