import type { Photo } from "@/data/trip";

/* Plain <img> with native lazy-loading: the site is a static export and the
   photos are pre-sized to ≤1920px. */
export default function Figure({
  photo,
  className = "",
  eager = false,
  sizes,
}: {
  photo: Photo;
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={`group relative overflow-hidden bg-sand ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        sizes={sizes}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
      />
      {photo.credit && (
        <figcaption className="absolute bottom-2 right-2 rounded bg-ink/45 px-1.5 py-0.5 text-[0.6rem] text-linen/85 backdrop-blur-sm">
          Foto: {photo.credit}
        </figcaption>
      )}
    </figure>
  );
}
