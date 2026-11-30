import React, { useEffect, useState } from 'react';
import { Package } from 'lucide-react';

interface ProductThumbnailProps {
  src?: string | null;
  alt: string;
  className?: string;
  iconClassName?: string;
}

export const ProductThumbnail: React.FC<ProductThumbnailProps> = ({
  src,
  alt,
  className = 'w-full h-full object-contain p-0.5',
  iconClassName = 'w-4 h-4 text-slate-400'
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return <Package className={iconClassName} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
