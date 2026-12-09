import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { Curtain, Parallax, Reveal } from "@/components/Motion";
import { FinalCta, PageHead } from "@/components/Shared";

export const metadata: Metadata = { title: "About", description: "The HydraGlow skincare philosophy, approach and clinic environment." };

const blocks = [
  { eyebrow: "Skincare philosophy", title: "Healthy first, glowing follows", text: "We favour gentle, regular care over harsh quick fixes. Skin that is comfortable and hydrated tends to look its best.", image: "profile" },
  { eyebrow: "Our approach", title: "Look, listen, then treat", text: "We ask about your routine and concerns, examine your skin, agree a plan and only then begin.", image: "therapist" },
  { eyebrow: "Professional expertise", title: "Trained hands matter", text: "The device is a tool. Judgement about pressure, serums and suitability comes from the person holding it.", image: "massage" },
];

export default function About() {
  return (
    <>
      <PageHead eyebrow="About HydraGlow" title="A calm clinic for clear, confident skin" text="HydraGlow is a demonstration brand for a modern skin and beauty clinic in Karachi." />
      <div className="wrap section grid gap-20">
        {blocks.map((b, i) => (
          <section key={b.title} className="grid items-center gap-10 md:grid-cols-12">
            <Curtain className={`soft md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}><Photo name={b.image} alt={b.title} natural /></Curtain>
            <Reveal from={i % 2 ? "left" : "right"} className="md:col-span-6 md:col-start-auto"><p className="eyebrow">{b.eyebrow}</p><h2 className="h2 mt-3">{b.title}</h2><p className="mt-5 max-w-lg">{b.text}</p></Reveal>
          </section>
        ))}
      </div>
      <section className="section">
        <div className="wrap">
        <div className="on-navy overflow-hidden rounded-[28px] p-8 pb-12 shadow-2xl shadow-[#0a1730]/20 md:p-14">
          <p className="eyebrow">Clinic environment</p><h2 className="h2 mt-3">Warm light, quiet rooms</h2>
          <Curtain className="soft mt-10"><Photo name="suite" alt="Treatment suite at dusk" sizes="100vw" natural /></Curtain>
          <Parallax distance={25} className="relative ml-auto w-3/5 md:-mt-24 md:mr-8 md:w-1/3"><Photo name="towels" alt="Orchids, candles and towels" className="soft mt-4 aspect-[3/2] border-4 border-(--navy)" /></Parallax>
        </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Why customers choose us</p>
          <ul className="mt-8">
            {["A consultation before every first treatment", "Prices shown before you book", "Private, unhurried appointments", "Simple after care you can actually follow"].map((x, i) => (
              <li key={x}><Reveal delay={i * 0.08} className="serif border-b border-[#d9ccb8] py-7 text-3xl md:text-5xl">{x}</Reveal></li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
