import Link from "next/link";
import { ArrowRight, ArrowUpRight, Droplet, HeartHandshake, ScanFace, ShieldCheck, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import Faq from "@/components/Faq";
import { Curtain, Parallax, Reveal } from "@/components/Motion";
import { FinalCta } from "@/components/Shared";
import { price, steps, testimonials, treatments } from "@/lib/data";

const strip = ["Consultation first", "Clean calm rooms", "Gentle technique", "Clear pricing", "Home care advice"];
const why = [
  { icon: ScanFace, title: "Skin check first", text: "Every plan starts with a look at your skin and your history." },
  { icon: ShieldCheck, title: "Hygiene routine", text: "Fresh linen, single use tips and sanitised handpieces." },
  { icon: HeartHandshake, title: "Honest advice", text: "If a treatment does not suit you, we say so." },
  { icon: Sparkles, title: "Quiet luxury", text: "Warm light, soft towels and no rushing." },
];
const bento = ["md:col-span-4 md:row-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2"];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="overflow-hidden border-y border-[#d9ccb8] bg-(--beige) py-4" aria-hidden="true">
        <div className="marquee serif text-2xl">
          {[...strip, ...strip, ...strip, ...strip].map((s, i) => <span key={i} className="flex items-center gap-6 pr-6 whitespace-nowrap">{s}<Droplet size={14} /></span>)}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow">Featured treatments</p><h2 className="h2 mt-3">Made for your skin today</h2></div>
            <Link href="/treatments" className="flex items-center gap-2 font-bold">All treatments and prices <ArrowRight size={18} /></Link>
          </Reveal>
          <div className="mt-12 grid auto-rows-[18rem] gap-4 md:grid-cols-6">
            {treatments.map((t, i) => (
              <Reveal key={t.slug} className={bento[i]} delay={(i % 3) * 0.08}>
                <Link href={`/contact?treatment=${t.slug}#book`} className="soft relative block h-full overflow-hidden text-white">
                  <Photo name={t.image} alt={t.name} className="h-full" sizes={i ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 768px) 100vw, 66vw"} />
                  <span className="absolute inset-0 bg-linear-to-t from-[#0a1730]/90 via-[#0a1730]/10" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                    <span><span className="serif block text-3xl leading-none">{t.name}</span><span className="mt-2 block text-sm opacity-80">{t.minutes} min · {price(t.price)} (sample)</span></span>
                    <ArrowUpRight className="shrink-0" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
        <div className="on-navy relative isolate overflow-hidden rounded-[28px] p-8 shadow-2xl shadow-[#0a1730]/20 md:p-14">
        <div className="orb right-0 bottom-0 h-96 w-96 bg-[#3d6aa8]/30" />
        <div className="relative">
          <Reveal><p className="eyebrow">Benefits of HydraFacial</p><h2 className="h2 mt-3 max-w-2xl">Four movements, one fresh face</h2></Reveal>
          <ol className="mt-14 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="on-navy p-8">
                <Reveal delay={i * 0.12}><span className="serif text-6xl text-(--gold)">0{i + 1}</span><h3 className="mt-6 text-3xl">{s.title}</h3><p className="mt-3 opacity-70">{s.text}</p></Reveal>
              </li>
            ))}
          </ol>
        </div>
        </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-16 lg:grid-cols-2">
          <Reveal from="left" className="relative mx-auto w-full max-w-lg pb-24">
            <Curtain className="soft"><Photo name="profile" alt="Side profile with a water bead on the cheek" natural /></Curtain>
            <Parallax className="absolute right-0 bottom-0 w-2/5"><Photo name="towels" alt="Orchids and candle" className="soft aspect-[3/2] border-8 border-(--ivory)" /></Parallax>
          </Reveal>
          <div>
            <Reveal from="right"><p className="eyebrow">Why choose HydraGlow</p><h2 className="h2 mt-3">Care you can feel, not just see</h2></Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {why.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}><Icon color="#9a7541" strokeWidth={1.4} size={30} /><h3 className="mt-3 text-2xl">{title}</h3><p className="mt-2 text-sm">{text}</p></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-(--beige)">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal from="left">
            <p className="eyebrow">Technology</p><h2 className="h2 mt-3">A console designed for precision</h2>
            <p className="mt-6">Controlled suction, separate serum vials and fine tipped handpieces let the therapist adjust each step to your comfort.</p>
            <ul className="mt-6 grid gap-3 font-bold">{["Adjustable suction", "Separate serum vials", "Single use treatment tips"].map((x) => <li key={x} className="flex gap-3"><Droplet size={18} />{x}</li>)}</ul>
          </Reveal>
          <div className="relative">
            <Curtain className="soft"><Photo name="suite" alt="Treatment suite with chair and device" natural /></Curtain>
            <Parallax distance={30} className="absolute -bottom-10 -left-4 w-2/5"><Photo name="serum" alt="" className="soft aspect-video shadow-2xl" /></Parallax>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
          <Reveal from="left"><Curtain className="soft"><Photo name="skin" alt="Close up of dewy skin and a closed eye" natural /></Curtain></Reveal>
          <Reveal from="right">
            <p className="eyebrow">Skin first</p><h2 className="h2 mt-3">Judge results in honest light</h2>
            <p className="mt-6">Real skin has texture. We look at it closely, agree what can reasonably improve, and promise nothing we cannot show.</p>
            <p className="mt-4 border-l-2 border-(--gold) pl-4 text-sm">AI generated demo image, not a real client or result.</p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-(--beige)">
        <div className="wrap grid lg:grid-cols-2">
          <Reveal from="left" className="self-center p-10 md:p-16"><Photo name="therapist" alt="Therapist in a navy tunic beside a rainy window" className="soft mx-auto w-full max-w-md" natural /></Reveal>
          <Reveal from="right" className="self-center p-8 md:p-20">
            <p className="eyebrow">Professional expertise</p><h2 className="h2 mt-3">Your skin, our expertise</h2>
            <p className="mt-6 max-w-md opacity-75">A consultation covers your concerns, routine and sensitivities before anything touches your skin. The real clinic adds its team and qualifications here.</p>
            <Link href="/about" className="btn mt-8">Our approach <ArrowRight size={18} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal><p className="eyebrow">Testimonials (sample text)</p><h2 className="h2 mt-3">How a visit should feel</h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.who} delay={i * 0.12} className={i === 1 ? "md:mt-12" : ""}>
                <figure className="soft h-full bg-white p-8 shadow-xl shadow-[#0a1730]/5">
                  <blockquote className="serif text-3xl leading-tight">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm font-bold">{t.who} · placeholder review</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-4"><h2 className="h2">Inside the clinic</h2><Link href="/gallery" className="flex gap-2 font-bold">Open gallery <ArrowRight size={18} /></Link></Reveal>
          <Curtain className="soft mt-10"><Photo name="suite" alt="Treatment suite at dusk" sizes="(max-width: 1200px) 100vw, 1200px" natural /></Curtain>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[["towels", "Orchid and towels"], ["massage", "Temple massage"], ["serum", "Serum vial"]].map(([n, alt]) => (
              <Curtain key={n} className="soft"><Photo name={n} alt={alt} className="aspect-[4/3]" sizes="(max-width: 768px) 100vw, 33vw" /></Curtain>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal><p className="eyebrow">Questions</p><h2 className="h2 mt-3">Before you visit</h2></Reveal>
          <Faq />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
