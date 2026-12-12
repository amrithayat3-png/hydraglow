import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { nav, site, whatsappLink } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="on-navy pt-20 pb-8 text-sm">
      <div className="wrap grid gap-12 md:grid-cols-4">
        <div className="space-y-4"><Logo /><p className="opacity-70">Cleanse, extract, hydrate, glow.</p></div>
        <nav aria-label="Footer" className="grid content-start gap-2">
          <p className="eyebrow mb-2">Explore</p>
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <address className="grid content-start gap-3 not-italic">
          <p className="eyebrow">Contact (sample)</p>
          <span className="flex gap-2"><MapPin size={18} className="shrink-0" />{site.address}</span>
          <span className="flex gap-2"><Phone size={18} />{site.phone}</span>
          <span className="flex gap-2"><Mail size={18} />{site.email}</span>
          <span className="flex gap-2"><Clock size={18} className="shrink-0" />{site.hours[0][0]}, {site.hours[0][1]}. Closed Sundays.</span>
        </address>
        <div className="grid content-start gap-3">
          <p className="eyebrow">Social</p>
          <a className="flex gap-2" href={whatsappLink("Hello HydraGlow")} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp</a>
          <p className="opacity-60">Instagram and Facebook links are added for the real clinic.</p>
        </div>
      </div>
      <p aria-hidden className="serif wrap mt-16 overflow-hidden text-center text-[clamp(3.5rem,17vw,16rem)] leading-[.85] tracking-[-0.03em] text-white/[.07] select-none">HydraGlow</p>
      <div className="wrap mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
        <p className="max-w-2xl opacity-60">Demonstration website. HydraGlow is a sample brand. Prices, contact details, reviews and imagery are illustrative only.</p>
        <a href="https://thebizbuzz.studio" target="_blank" rel="noreferrer" className="flex items-center gap-3 opacity-90 transition hover:opacity-100">
          <span className="text-sm">Created by</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bizbuzz-logo.webp" alt="BizBuzz" width={114} height={30} className="h-8 w-auto" />
        </a>
      </div>
    </footer>
  );
}
