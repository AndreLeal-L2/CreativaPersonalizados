"use client";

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
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      <img
        src={src}
        alt={alt}
        className="image-hover-zoom h-full w-full object-contain animate-fade-in"
      />
    </div>
  );
}
