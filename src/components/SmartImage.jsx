import React, { useState } from 'react';

export default function SmartImage({
  src,
  fallbackSrc = '/images/hero-kashmir.jpg',
  alt,
  className = '',
  loading = 'lazy',
}) {
  const [currentSrc, setCurrentSrc] = useState(src);

  React.useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
      className={className}
    />
  );
}
