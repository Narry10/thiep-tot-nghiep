import Image from "next/image";
import type { Photo } from "@/models/invitation.model";

interface CoverImageProps {
  photo: Photo;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** Ảnh phủ kín khung cha (cha cần `relative`) */
export function CoverImage({
  photo,
  sizes = "(min-width: 1024px) 680px, (min-width: 768px) 620px, 480px",
  priority,
  className,
}: CoverImageProps) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className ?? ""}`}
      style={photo.position ? { objectPosition: photo.position } : undefined}
    />
  );
}
