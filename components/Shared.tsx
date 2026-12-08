import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Photo from "./Photo";
import { Reveal } from "./Motion";

export function PageHead({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="on-navy relative overflow-hidden py-20 md:py-28">
      <div className="orb -top-24 right-0 h-80 w-80 bg-[#3d6aa8]/40" />
      <div className="wrap relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h2 mt-4 max-w-3xl md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-xl opacity-75">{text}</p>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="section">
      <Reveal className="wrap">
        <div className="soft grid overflow-hidden bg-(--powder) md:grid-cols-[1.4fr_1fr]">
          <div className="p-8 md:p-16">
            <p className="eyebrow">Your visit</p>
            <h2 className="h2 mt-4">Book your HydraFacial appointment today</h2>
            <Link href="/contact#book" className="btn mt-8">Reserve now <ArrowRight size={18} /></Link>
          </div>
          <Photo name="booking-art" alt="" className="min-h-72" />
        </div>
      </Reveal>
    </section>
  );
}
