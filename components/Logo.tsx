import { Droplet } from "lucide-react";
import { site } from "@/lib/data";

export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Droplet size={30} strokeWidth={1.2} color="var(--gold)" />
      <span className="leading-none">
        <span className="serif block pb-1 text-2xl leading-[1.15]">{site.name}</span>
        <span className="mt-1 block text-[.55rem] leading-none tracking-[.28em] uppercase opacity-70">{site.tagline}</span>
      </span>
    </span>
  );
}
