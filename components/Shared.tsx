import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Photo from "./Photo";
import { Reveal } from "./Motion";

export function PageHead({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="pt-8 md:pt-12">
      <div className="wrap">
        <div className="on-navy relative isolate overflow-hidden rounded-[28px] px-7 py-14 shadow-2xl shadow-[#0a1730]/20 md:px-14 md:py-20">
          <div className="orb -top-24 right-0 h-80 w-80 bg-[#3d6aa8]/40" />
          <div className="relative">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="h2 mt-4 max-w-3xl md:text-7xl">{title}</h1>
            <p className="mt-6 max-w-xl opacity-75">{text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="section">
      <Reveal className="wrap">
        <div className="relative isolate overflow-hidden rounded-[28px] text-white">
          <Photo name="massage" alt="" className="!absolute inset-0 -z-10" sizes="(max-width: 1200px) 100vw, 1200px" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0a1730]/95 via-[#0a1730]/70 to-[#0a1730]/15" />
          <div className="max-w-xl px-8 py-16 md:px-16 md:py-24">
            <p className="eyebrow !text-(--gold)">Your visit</p>
            <h2 className="h2 mt-4">Book your <em className="!text-(--powder)">HydraFacial</em> appointment today</h2>
            <Link href="/contact#book" className="btn mt-9">Reserve now <ArrowRight size={18} /></Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
