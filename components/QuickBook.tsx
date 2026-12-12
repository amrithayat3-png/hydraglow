"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, Droplet } from "lucide-react";
import { treatments } from "@/lib/data";

const localDate = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Demo shortcut: carries the choice to the booking form. Nothing is sent or stored.
export default function QuickBook() {
  const router = useRouter();
  const [treatment, setTreatment] = useState("");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  useEffect(() => setToday(localDate()), []);

  function go(e: React.FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (treatment) q.set("treatment", treatment);
    if (date) q.set("date", date);
    router.push(`/contact${q.size ? `?${q}` : ""}#book`);
  }

  return (
    <form onSubmit={go} aria-label="Quick booking" className="grid gap-px overflow-hidden rounded-[24px] bg-[#e7dcc9] shadow-2xl shadow-[#0a1730]/25 md:grid-cols-[1.3fr_1fr_auto]">
      <label className="flex items-center gap-4 bg-white px-6 py-5">
        <Droplet size={22} color="#9a7541" strokeWidth={1.4} />
        <span className="grid w-full text-xs font-bold tracking-[.18em] uppercase text-[#8a6428]">Treatment
          <select value={treatment} onChange={(e) => setTreatment(e.target.value)} className="mt-1 w-full bg-transparent text-base font-semibold tracking-normal text-(--navy) normal-case outline-none">
            <option value="">Choose a treatment</option>
            {treatments.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
          </select>
        </span>
      </label>
      <label className="flex items-center gap-4 bg-white px-6 py-5">
        <CalendarDays size={22} color="#9a7541" strokeWidth={1.4} />
        <span className="grid w-full text-xs font-bold tracking-[.18em] uppercase text-[#8a6428]">Date
          <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full bg-transparent text-base font-semibold tracking-normal text-(--navy) normal-case outline-none" />
        </span>
      </label>
      <button type="submit" className="btn !rounded-none !py-5 md:!px-10">Check times <ArrowRight size={18} /></button>
    </form>
  );
}
