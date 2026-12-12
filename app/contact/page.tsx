import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import ContactForm from "@/components/ContactForm";
import Photo from "@/components/Photo";
import { PageHead } from "@/components/Shared";
import { site, whatsappLink } from "@/lib/data";

export const metadata: Metadata = { title: "Contact and Booking", description: "Request an appointment (demo), message on WhatsApp and see opening hours." };

export default async function Contact({ searchParams }: { searchParams: Promise<{ treatment?: string; date?: string }> }) {
  const { treatment, date } = await searchParams;
  return (
    <>
      <PageHead eyebrow="Contact and booking" title="Choose your moment" text="Pick a treatment, date and time. This demo does not create real bookings." />
      <div className="wrap section grid gap-16 lg:grid-cols-[1.5fr_1fr]">
        <section id="book" className="scroll-mt-28">
          <h2 className="mb-8 text-4xl">Appointment request</h2>
          <BookingForm key={`${treatment ?? "none"}-${date ?? ""}`} initial={treatment} initialDate={date} />
        </section>
        <aside className="grid content-start gap-6">
          <Photo name="towels" alt="Folded towels, orchid and candle" className="soft" natural />
          <div className="soft bg-(--beige) p-7">
            <h2 className="flex items-center gap-3 text-3xl"><Clock />Opening hours</h2>
            <dl className="mt-4 grid gap-2 text-sm">{site.hours.map(([d, h]) => <div key={d} className="flex justify-between gap-3"><dt>{d}</dt><dd className="font-bold">{h}</dd></div>)}</dl>
            <h2 className="mt-8 flex items-center gap-3 text-3xl"><MapPin />Location</h2>
            <p className="mt-3 text-sm">{site.address}</p>
            <a className="btn mt-6" href={whatsappLink("Hello HydraGlow, I have a question.")} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp us</a>
          </div>
        </aside>
      </div>
      <section className="section">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div><p className="eyebrow">General enquiry</p><h2 className="h2 mt-3">Ask us anything</h2></div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
