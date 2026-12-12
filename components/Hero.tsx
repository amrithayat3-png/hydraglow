"use client";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import Photo from "./Photo";
import QuickBook from "./QuickBook";
import { Words } from "./Motion";
import { site } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative">
      <div className="on-navy relative overflow-hidden lg:min-h-[clamp(640px,calc(100svh-5rem),58vw)]">
        <motion.div className="lg:absolute lg:inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.8, delay: 1.2 }}>
          <Photo name="hero" alt="Client relaxing during a HydraFacial treatment" priority sizes="100vw" className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:[&_img]:!object-[center_20%]" />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-[#0a1730]/90 via-[#0a1730]/40 via-45% to-transparent to-70% lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/3 bg-linear-to-t from-[#0a1730]/70 to-transparent lg:block" />
        <div className="relative mx-auto flex max-w-[1200px] flex-col justify-end px-6 pt-10 pb-24 lg:absolute lg:inset-0 lg:left-1/2 lg:w-full lg:-translate-x-1/2 lg:pb-32">
          <p className="eyebrow !tracking-[.18em] sm:!tracking-[.3em]">Cleanse · Extract · Hydrate · Glow</p>
          <h1 className="serif mt-5 text-[clamp(3.6rem,13vw,5.2rem)] leading-[.92] tracking-[-0.03em] lg:text-[clamp(5rem,8.4vw,9rem)]">
            <Words text="Deep care." delay={1.3} /><br />
            <span className="text-(--powder) italic"><Words text="Lasting glow." delay={1.55} /></span>
          </h1>
          <p className="mt-7 flex items-center gap-3 text-sm opacity-85"><Clock size={16} color="var(--gold)" />{site.hours[0][0]} {site.hours[0][1]} · closed Sundays</p>
        </div>
      </div>
      <div className="wrap relative z-10 -mt-12 lg:-mt-14"><QuickBook /></div>
    </section>
  );
}
