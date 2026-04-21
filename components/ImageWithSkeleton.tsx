"use client";

import { useState } from "react";

interface ImageWithSkeletonProps {
  src: string;
  alt: string;
  aspectRatio?: "1/1" | "4/5" | "16/9";
  className?: string;
}

export default function ImageWithSkeleton({
  src,
  alt,
  aspectRatio = "1/1",
  className = "",
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      {!loaded && <div className="skeleton absolute inset-0 z-10" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`image-hover-zoom h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
