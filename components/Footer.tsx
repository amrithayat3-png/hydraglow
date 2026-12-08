import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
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
        </address>
        <div className="grid content-start gap-3">
          <p className="eyebrow">Social</p>
          <a className="flex gap-2" href={whatsappLink("Hello HydraGlow")} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp</a>
          <p className="opacity-60">Instagram and Facebook links are added for the real clinic.</p>
        </div>
      </div>
      <p className="wrap mt-14 border-t border-white/10 pt-6 opacity-60">
        Demonstration website. HydraGlow is a sample brand. Prices, contact details, reviews and imagery are illustrative only.
      </p>
    </footer>
  );
}
