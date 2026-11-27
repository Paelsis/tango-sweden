import React, { useState } from 'react';

export function CroppedImage({ src, alt, cropPercent = 25, width = '100%', className = '' }) {
  const [aspectRatio, setAspectRatio] = useState(null);

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.target;
    // Keep the middle 60% of the height (100% - 20% top - 20% bottom)
    const remainingHeightRatio = (100 - cropPercent * 2) / 100;
    const croppedHeight = naturalHeight * remainingHeightRatio;
    
    setAspectRatio(`${naturalWidth} / ${croppedHeight}`);
  };

  return (
    <img
      src={src}
      alt={alt}
      onLoad={handleImageLoad}
      className={className}
      style={{
        width,
        aspectRatio: aspectRatio || 'auto',
        objectFit: 'cover',
        objectPosition: 'center',
        display: 'block',
        marginLeft:'auto',
        marginRight:'auto'
      }}
    />
  );
}
