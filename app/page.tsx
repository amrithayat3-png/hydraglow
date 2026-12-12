import Link from "next/link";
import { ArrowRight, Droplet, HeartHandshake, ScanFace, ShieldCheck, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import Faq from "@/components/Faq";
import TreatmentSlider from "@/components/TreatmentSlider";
import { Curtain, Parallax, Reveal } from "@/components/Motion";
import { FinalCta } from "@/components/Shared";
import { steps, testimonials } from "@/lib/data";

const strip = ["Consultation first", "Clean calm rooms", "Gentle technique", "Clear pricing", "Home care advice"];
const why = [
  { icon: ScanFace, title: "Skin check first", text: "Every plan starts with a look at your skin and your history." },
  { icon: ShieldCheck, title: "Hygiene routine", text: "Fresh linen, single use tips and sanitised handpieces." },
  { icon: HeartHandshake, title: "Honest advice", text: "If a treatment does not suit you, we say so." },
  { icon: Sparkles, title: "Quiet luxury", text: "Warm light, soft towels and no rushing." },
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="overflow-hidden pt-20 pb-4" aria-hidden="true">
        <div className="marquee serif text-4xl italic text-(--navy)/70 md:text-5xl">
          {[...strip, ...strip, ...strip, ...strip].map((s, i) => <span key={i} className="flex items-center gap-8 pr-8 whitespace-nowrap">{s}<Droplet size={18} color="#d8b47e" /></span>)}
        </div>
      </div>

      <section className="overflow-x-clip py-10 lg:py-14">
        <TreatmentSlider>
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow">Featured treatments</p><h2 className="h2 mt-3">Made for <em>your skin</em> today</h2></div>
            <Link href="/treatments" className="link-cta">All treatments and prices <ArrowRight size={18} /></Link>
          </Reveal>
        </TreatmentSlider>
      </section>

      <section className="section">
        <div className="wrap">
        <div className="on-navy relative isolate overflow-hidden rounded-[28px] p-8 shadow-2xl shadow-[#0a1730]/20 md:p-14">
        <div className="orb right-0 bottom-0 h-96 w-96 bg-[#3d6aa8]/30" />
        <div className="relative">
          <Reveal><p className="eyebrow">Benefits of HydraFacial</p><h2 className="h2 mt-3 max-w-2xl">Four movements, <em>one fresh face</em></h2></Reveal>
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
            <Reveal from="right"><p className="eyebrow">Why choose HydraGlow</p><h2 className="h2 mt-3">Care you can feel, <em>not just see</em></h2></Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {why.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}><Icon color="#9a7541" strokeWidth={1.4} size={30} /><h3 className="mt-3 text-2xl">{title}</h3><p className="mt-2 text-sm">{text}</p></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden text-white">
        <Photo name="suite" alt="Treatment suite with chair and device" className="!absolute inset-0 -z-10" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0a1730]/92 via-[#0a1730]/60 to-[#0a1730]/10" />
        <div className="wrap py-28 md:py-44">
          <Reveal from="left" className="max-w-xl">
            <p className="eyebrow !text-(--gold)">Technology</p>
            <h2 className="h2 mt-3">A console designed for <em className="!text-(--powder)">precision</em></h2>
            <p className="mt-6 text-lg opacity-85">Controlled suction, separate serum vials and fine tipped handpieces let the therapist adjust each step to your comfort.</p>
            <ul className="mt-8 grid gap-3 font-bold">{["Adjustable suction", "Separate serum vials", "Single use treatment tips"].map((x) => <li key={x} className="flex gap-3"><Droplet size={18} color="#d8b47e" />{x}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="grid items-center gap-12 md:grid-cols-[1.25fr_1fr]">
          <Reveal from="left"><Curtain className="rounded-r-[28px] md:rounded-r-[40px]"><Photo name="skin" alt="Close up of dewy skin and a closed eye" natural /></Curtain></Reveal>
          <Reveal from="right" className="px-5 md:pr-[max(1.25rem,calc((100vw_-_1200px)/2))]">
            <p className="eyebrow">Skin first</p><h2 className="h2 mt-3">Judge results in <em>honest light</em></h2>
            <p className="lead mt-6">Real skin has texture. We look at it closely, agree what can reasonably improve, and promise nothing we cannot show.</p>
            <p className="mt-5 border-l-2 border-(--gold) pl-4 text-sm">AI generated demo image, not a real client or result.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal from="left" className="self-center py-8 pr-0 lg:order-1 lg:pr-20">
            <p className="eyebrow">Professional expertise</p><h2 className="h2 mt-3">Your skin, <em>our expertise</em></h2>
            <p className="lead mt-6 max-w-md">A consultation covers your concerns, routine and sensitivities before anything touches your skin. The real clinic adds its team and qualifications here.</p>
            <Link href="/about" className="btn mt-8">Our approach <ArrowRight size={18} /></Link>
          </Reveal>
          <Reveal from="right" className="self-center lg:order-2"><Photo name="therapist" alt="Therapist in a navy tunic beside a rainy window" className="soft mx-auto w-full max-w-md" natural /></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal><p className="eyebrow">Testimonials (sample text)</p><h2 className="h2 mt-3">How a visit <em>should feel</em></h2></Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {testimonials.map((t, i) => (
              <Reveal key={t.who} delay={i * 0.12}>
                <figure className="h-full border-t border-(--navy)/20 pt-8">
                  <span className="serif block text-7xl leading-none text-(--gold)">“</span>
                  <blockquote className="serif -mt-2 text-3xl leading-snug">{t.quote}</blockquote>
                  <figcaption className="mt-6 text-sm font-bold">{t.who} · placeholder review</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-4"><h2 className="h2">Inside the <em>clinic</em></h2><Link href="/gallery" className="link-cta">Open gallery <ArrowRight size={18} /></Link></Reveal>
          <Curtain className="soft mt-10"><Photo name="suite" alt="Treatment suite at dusk" sizes="(max-width: 1200px) 100vw, 1200px" natural /></Curtain>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[["towels", "Orchid and towels"], ["massage", "Temple massage"], ["serum", "Serum vial"]].map(([n, alt]) => (
              <Curtain key={n} className="soft"><Photo name={n} alt={alt} className="aspect-[4/3]" sizes="(max-width: 768px) 100vw, 33vw" /></Curtain>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1.5fr]">
          <Reveal><p className="eyebrow">Questions</p><h2 className="h2 mt-3">Before <em>you visit</em></h2></Reveal>
          <Faq />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
