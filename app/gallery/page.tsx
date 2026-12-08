import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { FinalCta, PageHead } from "@/components/Shared";

export const metadata: Metadata = { title: "Gallery", description: "Treatments, clinic interiors, equipment and skincare photography." };

export default function GalleryPage() {
  return (
    <>
      <PageHead eyebrow="Gallery" title="The HydraGlow experience" text="Tap any photograph to enlarge it. Imagery is AI generated for this demo." />
      <div className="wrap section"><Gallery /></div>
      <FinalCta />
    </>
  );
}
