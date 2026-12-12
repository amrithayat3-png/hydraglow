"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { price, treatments, whatsappLink } from "@/lib/data";

const times = ["11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];
const label = (t: string) => { const h = Number(t.slice(0, 2)); return `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`; };
const localDate = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

type Values = { treatment: string; date: string; time: string; name: string; phone: string; message: string };

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (!v.treatment) e.treatment = "Please choose a treatment.";
  if (!v.date) e.date = "Please choose a date.";
  else if (v.date < localDate()) e.date = "That date has passed.";
  else if (new Date(`${v.date}T12:00`).getDay() === 0) e.date = "We are closed on Sundays.";
  if (!v.time) e.time = "Please choose a time.";
  else if (v.date === localDate() && Number(v.time.slice(0, 2)) <= new Date().getHours()) e.time = "That time has passed today.";
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^\+?\d{10,15}$/.test(v.phone.replace(/[\s()-]/g, ""))) e.phone = "Enter a valid number, for example 0300 1234567.";
  return e;
}

export default function BookingForm({ initial = "", initialDate = "" }: { initial?: string; initialDate?: string }) {
  const start: Values = { treatment: treatments.some((t) => t.slug === initial) ? initial : "", date: /^\d{4}-\d{2}-\d{2}$/.test(initialDate) ? initialDate : "", time: "", name: "", phone: "", message: "" };
  const [v, setV] = useState<Values>(start);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [done, setDone] = useState(false);
  const [today, setToday] = useState("");
  useEffect(() => setToday(localDate()), []);

  const t = treatments.find((x) => x.slug === v.treatment);
  const text = `Hello HydraGlow, I would like to request an appointment.\nTreatment: ${t?.name ?? "not chosen"}\nDate: ${v.date || "not chosen"}\nTime: ${v.time ? label(v.time) : "not chosen"}\nName: ${v.name}\nPhone: ${v.phone}${v.message ? `\nNote: ${v.message}` : ""}`;

  const bind = (key: keyof Values) => ({
    id: key, name: key, value: v[key], "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `${key}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [key]: e.target.value }),
  });
  const err = (key: keyof Values) => errors[key] && <span id={`${key}-error`} className="error">{errors[key]}</span>;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(first)?.focus();
    else setDone(true); // DEMO: nothing is sent or stored
  }

  if (done && t) {
    return (
      <motion.div role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="on-navy soft p-8 text-center md:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-(--gold) text-(--navy)"><Check size={32} /></span>
        <p className="eyebrow mt-6">Demo confirmation</p>
        <h2 className="mt-3 text-4xl">Thank you, {v.name.trim()}</h2>
        <p className="mt-4 opacity-80">This is a demonstration. No appointment has been booked and nothing has been sent or saved.</p>
        <dl className="mx-auto mt-8 grid max-w-sm grid-cols-2 gap-3 text-left">
          <dt className="opacity-60">Treatment</dt><dd>{t.name}</dd>
          <dt className="opacity-60">Date</dt><dd>{new Date(`${v.date}T12:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" })}</dd>
          <dt className="opacity-60">Time</dt><dd>{label(v.time)}</dd>
          <dt className="opacity-60">Sample price</dt><dd>{price(t.price)}</dd>
        </dl>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className="btn" href={whatsappLink(text)} target="_blank" rel="noreferrer"><MessageCircle size={18} />Open in WhatsApp</a>
          <button className="btn btn-line" onClick={() => { setV(start); setDone(false); }}>New request</button>
        </div>
      </motion.div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="field sm:col-span-2">Treatment
        <select {...bind("treatment")}>
          <option value="">Select a treatment</option>
          {treatments.map((x) => <option key={x.slug} value={x.slug}>{x.name} ({price(x.price)}, sample)</option>)}
        </select>{err("treatment")}
      </label>
      <label className="field">Preferred date<input type="date" min={today} {...bind("date")} />{err("date")}</label>
      <label className="field">Preferred time
        <select {...bind("time")}><option value="">Select a time</option>{times.map((x) => <option key={x} value={x}>{label(x)}</option>)}</select>{err("time")}
      </label>
      <label className="field">Your name<input autoComplete="name" {...bind("name")} />{err("name")}</label>
      <label className="field">Phone number<input type="tel" autoComplete="tel" {...bind("phone")} />{err("phone")}</label>
      <label className="field sm:col-span-2">Message (optional)<textarea rows={4} maxLength={500} {...bind("message")} /></label>
      <button type="submit" className="btn">Request appointment <ArrowRight size={18} /></button>
      <a className="btn btn-line" href={whatsappLink(text)} target="_blank" rel="noreferrer"><MessageCircle size={18} />Book on WhatsApp</a>
      <p className="text-xs sm:col-span-2">Demo form: submitting does not book a real appointment.</p>
    </form>
  );
}
