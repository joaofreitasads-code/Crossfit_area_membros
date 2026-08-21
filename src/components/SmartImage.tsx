import React, { useState } from 'react';
import { getOptimizedImageUrl, getOptimizedSrcSet, ImageSize } from '../utils/imageOptimizer';

interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'size'> {
  src: string;
  alt: string;
  size?: ImageSize;
  priority?: boolean;
  aspectRatioClass?: string;
  containerClassName?: string;
  showSkeleton?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  size = 'medium',
  priority = false,
  className = '',
  containerClassName = '',
  showSkeleton = true,
  onError,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const optimizedSrc = getOptimizedImageUrl(src, size);
  const srcSet = getOptimizedSrcSet(src);
  const fallbackUrl = 'https://lh3.googleusercontent.com/d/1QTilA6DD3Xf5Xbe9QMJDabScse7oMBM9=w600-rw';

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {/* Skeleton Shimmer Background while loading */}
      {showSkeleton && !isLoaded && !hasError && (
        <div className="absolute inset-0 bg-zinc-900 animate-pulse flex items-center justify-center">
          <div className="w-6 h-6 rounded-full border-2 border-red-500/30 border-t-red-500 animate-spin" />
        </div>
      )}

      <img
        src={hasError ? fallbackUrl : optimizedSrc}
        srcSet={hasError ? undefined : srcSet}
        sizes={props.sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={(e) => {
          setHasError(true);
          if (onError) onError(e);
        }}
        className={`transition-opacity duration-300 ease-in-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        {...props}
      />
    </div>
  );
};
