import Image from "next/image";
import { focus, img, ratio } from "@/lib/data";

export default function Photo({ name, alt, className = "", sizes = "(max-width: 768px) 100vw, 50vw", priority = false, natural = false }:
  { name: string; alt: string; className?: string; sizes?: string; priority?: boolean; natural?: boolean }) {
  return (
    <div className={`photo ${className}`} style={natural ? { aspectRatio: ratio(name) } : undefined}>
      <Image src={img(name)} alt={alt} fill sizes={sizes} quality={92} priority={priority} style={focus[name] ? { objectPosition: focus[name] } : undefined} />
    </div>
  );
}
