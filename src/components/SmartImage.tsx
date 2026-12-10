import { useState, type ImgHTMLAttributes, type ReactNode } from 'react';

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Rendered instead of the image if the file is missing or fails to load. */
  fallback: ReactNode;
}

/** <img> with a graceful fallback when an asset is missing. */
export default function SmartImage({ fallback, onError, ...props }: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      decoding="async"
      {...props}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
    />
  );
}
