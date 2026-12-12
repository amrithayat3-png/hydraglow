"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Photo from "./Photo";
import { price, treatments } from "@/lib/data";

/* Scroll-linked rail: the block pins under the header, the cards glide left
   as the visitor scrolls, then the page continues normally. */
export default function TreatmentSlider({ children }: { children?: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const [runway, setRunway] = useState<number | null>(null);

  useEffect(() => {
    let shift = 0;
    let raf = 0;
    const measure = () => {
      if (!outer.current || !pin.current || !rail.current) return;
      shift = Math.max(0, rail.current.offsetWidth - document.documentElement.clientWidth);
      setRunway(pin.current.offsetHeight + shift);
      paint();
    };
    const paint = () => {
      if (!outer.current || !rail.current) return;
      const top = outer.current.getBoundingClientRect().top - 80;
      const p = shift ? Math.min(1, Math.max(0, -top / shift)) : 0;
      rail.current.style.transform = `translate3d(${-p * shift}px,0,0)`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 600);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={outer} style={runway ? { height: runway } : undefined}>
      <div ref={pin} className="sticky top-20 flex min-h-[calc(100svh-5rem)] flex-col justify-center py-6">
        <div className="wrap">{children}</div>
        <div className="mt-10 -mx-5 lg:-mx-[max(1.25rem,calc((100vw_-_1200px)/2))]">
          <ul ref={rail} className="flex w-max gap-5 px-5 will-change-transform lg:px-[max(1.25rem,calc((100vw_-_1200px)/2))]">
            {treatments.map((t, i) => (
              <li key={t.slug} className="w-[68vw] shrink-0 sm:w-[clamp(15rem,calc((100svh-26rem)*0.8),24rem)]">
                <Link href={`/contact?treatment=${t.slug}#book`} className="group block">
                  <Photo name={t.image} alt={t.name} className="soft aspect-[4/5]" sizes="(max-width: 640px) 68vw, 384px" />
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold tracking-[.2em] text-[#8a6428]">0{i + 1} · {t.minutes} MIN</p>
                      <h3 className="serif mt-1 text-2xl leading-tight sm:text-3xl">{t.name}</h3>
                      <p className="mt-1 text-sm">{price(t.price)} <span className="opacity-60">sample price</span></p>
                    </div>
                    <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-(--navy)/25 transition group-hover:bg-(--gold) group-hover:border-(--gold)"><ArrowUpRight size={18} /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
