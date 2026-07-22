import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  return (
    <div className="flex flex-col gap-1 md:gap-2">
      {images.map((img, idx) => (
        <div key={idx} className="relative w-full aspect-[4/5] bg-[#f5f5f5]">
          <Image
            src={img}
            alt={`Product image ${idx + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={idx === 0}
          />
        </div>
      ))}
    </div>
  );
}
