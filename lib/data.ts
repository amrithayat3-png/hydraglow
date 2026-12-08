// All editable demo content lives in this file.

export const site = {
  name: "HydraGlow",
  tagline: "Skin & Beauty Clinic",
  // CHANGE THIS to the salon's WhatsApp number: country code first, no + or spaces.
  whatsapp: "923000000000",
  phone: "+92 300 0000000",
  email: "hello@hydraglow.example",
  address: "Sample Address: Suite 12, Main Boulevard, Clifton, Karachi",
  hours: [
    ["Monday to Saturday", "11:00 AM to 8:00 PM"],
    ["Sunday", "Closed"],
  ],
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/treatments", label: "Treatments" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const img = (name: string) => `/images/${name}.webp`;

export const treatments = [
  { slug: "signature", name: "HydraFacial Signature", image: "hero", minutes: 45, price: 12000,
    description: "The full ritual: cleanse, gentle exfoliation, suction extraction and a serum infusion in one visit.",
    benefits: ["Refreshed, smoother feel", "Clearer looking pores", "Comfortable, no planned downtime"] },
  { slug: "deep-cleansing", name: "Deep Cleansing Facial", image: "towels", minutes: 60, price: 7500,
    description: "A thorough reset for congested skin that deals with daily pollution, oil and sunscreen build up.",
    benefits: ["Lifts surface impurities", "Softer texture", "Calming finish mask"] },
  { slug: "acne-control", name: "Acne Control Treatment", image: "skin", minutes: 50, price: 9000,
    description: "A gentle, targeted session for oily and breakout prone skin, planned after a skin check.",
    benefits: ["Helps manage excess oil", "Targets clogged pores", "Soothing after care plan"] },
  { slug: "anti-aging", name: "Anti-Aging Facial", image: "massage", minutes: 60, price: 14000,
    description: "Peptide rich layering and lifting massage for skin that is starting to look tired or lined.",
    benefits: ["Plumper looking skin", "Softened look of fine lines", "Relaxing facial massage"] },
  { slug: "brightening", name: "Skin Brightening", image: "serum", minutes: 45, price: 10000,
    description: "Antioxidant serums and mild exfoliation aimed at dullness and uneven looking tone.",
    benefits: ["Fresher complexion", "More even looking tone", "Event ready finish"] },
  { slug: "hydration", name: "Intense Hydration Therapy", image: "profile", minutes: 40, price: 8500,
    description: "A moisture first infusion for dry, tight or air conditioned skin.",
    benefits: ["Dewy, comfortable skin", "Supports the moisture barrier", "Ideal between seasons"] },
];

// Natural width and height of each photo, so frames can match and never cut faces.
export const ratio = (name: string) => {
  const g = gallery.find((x) => x.file === name);
  return g ? `${g.w} / ${g.h}` : "4 / 3";
};

// Where to centre a photo when a frame has to crop it.
export const focus: Record<string, string> = {
  hero: "78% 30%", profile: "50% 30%", therapist: "50% 25%", skin: "50% 50%",
};

export const price = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;

export const steps = [
  { title: "Cleanse", text: "Lifts away the day and gently exfoliates the surface." },
  { title: "Extract", text: "Controlled suction helps clear debris from pores." },
  { title: "Hydrate", text: "Serums are infused while the skin is freshly prepared." },
  { title: "Glow", text: "A protective finish, plus simple advice for home." },
];

export const testimonials = [
  { quote: "The room was calm, every step was explained, and my skin felt wonderfully fresh.", who: "Sample client A" },
  { quote: "I liked that they checked my skin first instead of selling me the biggest package.", who: "Sample client B" },
  { quote: "Booking was simple and the session fitted neatly into my lunch break.", who: "Sample client C" },
];

export const faqs = [
  ["What happens during a HydraFacial?", "A handheld tip cleanses, exfoliates, extracts and infuses serum in a set sequence. Your therapist checks your skin before starting."],
  ["Does it hurt?", "Most people describe it as a cool, light suction. Tell your therapist at any point if something feels uncomfortable."],
  ["Is it suitable for every skin type?", "Not always. Active infections, sunburn, some medicines, pregnancy and certain skin conditions need advice first. A consultation comes before treatment."],
  ["How often should I book?", "Many clinics suggest about once a month, but your therapist will advise based on your skin."],
  ["Is this a real booking website?", "No. This is a demonstration. The forms do not send or store anything, and prices are sample values."],
];

export const gallery = [
  { file: "hero", cat: "Treatments", alt: "Client resting while a handpiece treats her cheek", w: 2400, h: 1350 },
  { file: "profile", cat: "Skin", alt: "Side profile with a single water bead on the cheek", w: 1817, h: 2272 },
  { file: "suite", cat: "Clinic", alt: "Treatment suite at dusk with chair and device", w: 2400, h: 1350 },
  { file: "massage", cat: "Treatments", alt: "Gloved hands giving a temple massage", w: 2400, h: 1600 },
  { file: "serum", cat: "Products", alt: "Glass vial and dropper on wet dark stone", w: 2048, h: 2048 },
  { file: "therapist", cat: "Clinic", alt: "Therapist in a navy tunic beside a rainy window", w: 1817, h: 2272 },
  { file: "skin", cat: "Skin", alt: "Close up of dewy skin and a closed eye", w: 2400, h: 1600 },
  { file: "towels", cat: "Products", alt: "Folded towels, orchid stem and candle", w: 2400, h: 1600 },
  { file: "handpiece", cat: "Equipment", alt: "Treatment handpiece with a blue tip", w: 726, h: 726 },
];
