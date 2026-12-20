import {useState} from 'react';

interface SafeImgProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export function SafeImg({
  src,
  alt,
  className = '',
  loading = 'eager',
  decoding = 'async',
  fetchPriority = 'low',
  fallbackLabel,
}: SafeImgProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`safe-img-fallback ${className}`} role="img" aria-label={alt}>
        <span>🧸</span>
        {fallbackLabel ? <span>{fallbackLabel}</span> : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
    />
  );
}
