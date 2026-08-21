/**
 * Image Optimization Utilities for Mobile & High-Performance Web
 * Optimizes Google Drive (lh3.googleusercontent.com), Unsplash, and generic CDN images
 */

export type ImageSize = 'thumbnail' | 'medium' | 'large' | 'full';

export function getOptimizedImageUrl(url: string | undefined, size: ImageSize | string = 'medium'): string {
  if (!url) return 'https://lh3.googleusercontent.com/d/1QTilA6DD3Xf5Xbe9QMJDabScse7oMBM9=w600-rw';

  // 1. Google Drive / UserContent CDN (lh3.googleusercontent.com)
  if (url.includes('lh3.googleusercontent.com/d/')) {
    // Strip existing query or size suffixes like =w... or =s...
    const baseUrl = url.split('=')[0];
    switch (size) {
      case 'thumbnail':
        return `${baseUrl}=w480-rw`; // Super lightweight WebP for grid/list (~35KB)
      case 'medium':
        return `${baseUrl}=w800-rw`; // High-def WebP for card detail (~100KB)
      case 'large':
      case 'full':
        return `${baseUrl}=w1600-rw`; // Ultra sharp for full screen modal zoom (~250KB vs 10MB raw)
    }
  }

  // 2. Unsplash Images
  if (url.includes('images.unsplash.com')) {
    const baseUrl = url.split('?')[0];
    switch (size) {
      case 'thumbnail':
        return `${baseUrl}?q=75&w=500&auto=format&fit=crop`;
      case 'medium':
        return `${baseUrl}?q=80&w=900&auto=format&fit=crop`;
      case 'large':
      case 'full':
        return `${baseUrl}?q=85&w=1600&auto=format&fit=crop`;
    }
  }

  // Return url as is for others
  return url;
}

/**
 * Generates standard srcSet for responsive mobile loading
 */
export function getOptimizedSrcSet(url: string | undefined): string | undefined {
  if (!url) return undefined;

  if (url.includes('lh3.googleusercontent.com/d/')) {
    const baseUrl = url.split('=')[0];
    return `${baseUrl}=w400-rw 400w, ${baseUrl}=w800-rw 800w, ${baseUrl}=w1400-rw 1400w`;
  }

  if (url.includes('images.unsplash.com')) {
    const baseUrl = url.split('?')[0];
    return `${baseUrl}?q=75&w=400&auto=format&fit=crop 400w, ${baseUrl}?q=80&w=800&auto=format&fit=crop 800w, ${baseUrl}?q=85&w=1400&auto=format&fit=crop 1400w`;
  }

  return undefined;
}
