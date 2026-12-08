"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const ease = [0.2, 0.8, 0.2, 1] as const;

// Moves in when scrolled into view and back out when it leaves
const offsets = { up: { x: 0, y: 40 }, left: { x: -70, y: 0 }, right: { x: 70, y: 0 } };

export function Reveal({ children, delay = 0, className, from = "up" }:
  { children: React.ReactNode; delay?: number; className?: string; from?: keyof typeof offsets }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, ...offsets[from] }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.15 }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  );
}

// Thin gold line showing how far the page is scrolled
export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-(--gold)" style={{ scaleX: scrollYProgress }} />;
}

// A curtain slides off the photo as it enters the screen
export function Curtain({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-(--beige)" style={{ originY: 0 }}
        initial={{ scaleY: 1 }} whileInView={{ scaleY: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease }} />
    </div>
  );
}

export function Parallax({ children, distance = 50, className }: { children: React.ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return <div ref={ref} className={className}><motion.div style={{ y }}>{children}</motion.div></div>;
}

export function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
          <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: delay + i * 0.12, ease }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </>
  );
}
