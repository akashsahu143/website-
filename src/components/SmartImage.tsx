import { useState } from 'react';
import { Package } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-contain',
  fallbackLabel,
  priority = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-[#F4F6F9] text-[#526074] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 text-[#164E91]/60 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#202938] line-clamp-2">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
