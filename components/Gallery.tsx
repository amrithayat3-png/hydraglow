"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, img } from "@/lib/data";

const cats = ["All", ...Array.from(new Set(gallery.map((g) => g.cat)))];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const close = useRef<HTMLButtonElement>(null);
  const items = cat === "All" ? gallery : gallery.filter((g) => g.cat === cat);
  const isOpen = index !== null;
  const move = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (!isOpen) return;
    const before = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; before?.focus(); };
  }, [isOpen, move]);

  const current = index === null ? null : items[index];

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`border-b-2 px-3 py-2 text-sm font-bold ${cat === c ? "border-(--gold)" : "border-transparent opacity-60"}`}>{c}</button>
        ))}
      </div>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((g, i) => (
          <motion.button layout key={g.file} onClick={() => setIndex(i)} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="photo soft mb-5 block w-full break-inside-avoid text-left" aria-label={`Open photo: ${g.alt}`}>
            <Image src={img(g.file)} alt={g.alt} width={g.w} height={g.h} quality={92} className="h-auto w-full" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
            <span className="glass absolute bottom-3 left-3 rounded-full !bg-[#0a1730]/70 px-3 py-1 text-xs text-white">{g.cat}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {current && (
          <motion.div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-[#050c1b]/95 p-4 text-white"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIndex(null)}>
            <button ref={close} className="absolute top-4 right-4 p-3" aria-label="Close" onClick={() => setIndex(null)}><X /></button>
            <motion.div key={current.file} initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()}>
              {/* capped near the real photo size so it stays sharp */}
              <Image src={img(current.file)} alt={current.alt} width={current.w} height={current.h} quality={92} className="h-auto max-h-[70vh] w-auto max-w-[min(92vw,1200px)] rounded-xl" />
            </motion.div>
            <p className="text-center text-sm">{current.alt}</p>
            <div className="flex gap-6" onClick={(e) => e.stopPropagation()}>
              <button className="p-3" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
              <button className="p-3" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
