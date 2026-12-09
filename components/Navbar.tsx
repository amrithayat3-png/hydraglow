"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { nav } from "@/lib/data";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const current = hover ?? nav.find((n) => n.href === path)?.href ?? null;

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="on-navy sticky top-0 z-50 border-b border-white/10">
      <div className="wrap flex h-20 items-center justify-between">
        <Link href="/" aria-label="HydraGlow home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-5 text-sm lg:flex">
          <div className="relative flex rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-md" onMouseLeave={() => setHover(null)}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
                onMouseEnter={() => setHover(n.href)} onFocus={() => setHover(n.href)} onBlur={() => setHover(null)}
                className="relative z-10 rounded-full px-4 py-2">
                {current === n.href && <motion.span layoutId="pill-glide" className="absolute inset-0 -z-10 rounded-full bg-white/15" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                {current === n.href && <motion.span layoutId="pill-drop" className="absolute bottom-0.5 left-[calc(50%-3px)] h-1.5 w-1.5 rounded-full bg-(--gold)" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                {n.label}
              </Link>
            ))}
          </div>
          <span className="ripple-wrap"><Link href="/contact#book" className="btn btn-shine !py-3">Book now</Link></span>
        </nav>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Mobile" className="on-navy absolute inset-x-0 top-20 flex h-[calc(100dvh-5rem)] flex-col gap-2 overflow-y-auto px-6 py-8 lg:hidden"
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="serif border-b border-white/10 py-3 text-4xl">{n.label}</Link>
            ))}
            <Link href="/contact#book" onClick={() => setOpen(false)} className="btn mt-6">Book your treatment</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
