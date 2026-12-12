import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import Photo from "@/components/Photo";
import { Curtain, Reveal } from "@/components/Motion";
import { FinalCta, PageHead } from "@/components/Shared";
import { price, treatments } from "@/lib/data";

export const metadata: Metadata = { title: "Treatments", description: "HydraFacial and facial treatments with sample prices in PKR." };

export default function Treatments() {
  return (
    <>
      <PageHead eyebrow="Treatment menu" title="Six ways to care for your skin" text="All prices and durations are demonstration content. A real clinic sets its own." />
      <div className="wrap section grid gap-20 md:gap-32">
        {treatments.map((t, i) => (
          <article key={t.slug} id={t.slug} className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-20">
            <Curtain className={`${i % 2 ? "md:order-2" : ""} soft mx-auto w-full max-w-xl`}><Photo name={t.image} alt={t.name} natural /></Curtain>
            <Reveal from={i % 2 ? "left" : "right"}>
              <p className="flex items-center gap-3 text-sm font-bold"><span className="serif text-5xl font-medium text-(--gold)">0{i + 1}</span><Clock size={16} />{t.minutes} minutes</p>
              <h2 className="h2 mt-3">{t.name}</h2>
              <p className="mt-5">{t.description}</p>
              <ul className="mt-6 grid gap-2">{t.benefits.map((b) => <li key={b} className="flex gap-3"><Check size={18} color="#9a7541" />{b}</li>)}</ul>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#d9ccb8] pt-6">
                <p><span className="serif text-4xl">{price(t.price)}</span> <span className="text-xs">sample price</span></p>
                <Link href={`/contact?treatment=${t.slug}#book`} className="link-cta">Book this <ArrowRight size={18} /></Link>
              </div>
            </Reveal>
          </article>
        ))}
      </div>
      <FinalCta />
    </>
  );
}
