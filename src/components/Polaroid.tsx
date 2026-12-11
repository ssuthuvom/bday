import type { ReactNode } from "react";

/** A taped Polaroid: white border, handwritten caption, washi tape on top. */
export default function Polaroid({
  caption,
  tiltClass = "",
  tapeClass = "",
  children,
  className = "",
}: {
  caption: string;
  tiltClass?: string;
  tapeClass?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`polaroid ${tiltClass} ${className}`}>
      <span aria-hidden="true" className={`tape ${tapeClass}`} />
      <div className="polaroid-art">{children}</div>
      <figcaption className="polaroid-caption">{caption}</figcaption>
    </figure>
  );
}
