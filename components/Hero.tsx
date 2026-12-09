"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Droplet, Sparkles, Waves } from "lucide-react";
import Photo from "./Photo";
import { Words } from "./Motion";

const chips = [
  { icon: Droplet, text: "Deep cleansing" },
  { icon: Waves, text: "Intense hydration" },
  { icon: Sparkles, text: "Radiant glow" },
];

export default function Hero() {
  return (
    <section className="on-navy fade-bottom relative overflow-hidden">
      <div className="relative lg:h-[clamp(580px,calc(100svh-5rem),56.25vw)]">
        <motion.div className="lg:absolute lg:inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.8, delay: 1.2 }}>
          <Photo name="hero" alt="Client relaxing during a HydraFacial treatment" priority sizes="100vw" className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:[&_img]:!object-[center_20%]" />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-[#0a1730]/85 via-[#0a1730]/35 via-40% to-transparent to-60% lg:block" />
        <div className="relative mx-auto flex h-full max-w-[1200px] items-center px-6 py-12">
          <div className="lg:max-w-[30rem]">
            <p className="eyebrow">Cleanse · Extract · Hydrate · Glow</p>
            <h1 className="h1 mt-5 lg:!text-[clamp(3rem,5vw,4.75rem)]"><Words text="Deep care." delay={1.3} /><br /><span className="text-(--powder) italic"><Words text="Lasting glow." delay={1.55} /></span></h1>
            <p className="mt-6 max-w-md text-lg opacity-85">HydraGlow is a skin clinic built around one idea: look at your skin first, then treat it gently and well.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact#book" className="btn">Book your treatment <ArrowRight size={18} /></Link>
              <Link href="/treatments" className="btn btn-line">View treatments</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              {chips.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2"><Icon size={16} color="var(--gold)" />{text}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
