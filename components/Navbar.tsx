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
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined} className="relative py-2">
              {n.label}
              {path === n.href && <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-0.5 h-px bg-(--gold)" />}
            </Link>
          ))}
          <Link href="/contact#book" className="btn !py-3">Book now</Link>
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
