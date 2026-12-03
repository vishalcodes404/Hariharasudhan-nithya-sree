export interface WeddingEventItem {
  id: string;
  title: string;
  subtitle: string;
  dayDate: string;
  timeRange: string;
  isoStart: string;
  isoEnd: string;
  attireHint: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: "portrait" | "landscape" | "square";
}

export const WEDDING_CONFIG = {
  couple: {
    groomName: "HARI",
    groomShort: "Hari",
    groomQualification: "B.A. (Hons.), Singapore",
    groomBio:
      "Grounded in tradition and inspired by global horizons, carrying forward the warmth and values of his family with quiet grace.",
    groomPhoto: "/images/groom-statue.png",
    brideName: "NITHYA",
    brideShort: "Nithya",
    brideQualification: "B.B.A (CA)",
    brideBio:
      "Radiant with timeless grace and gentle kindness, weaving cherished heritage into every joyful moment ahead.",
    bridePhoto: "/images/bride-statue.png",
  },
  dateDisplay: "13 & 14 DECEMBER 2026",
  receptionSummary: "13 Dec · Reception",
  weddingSummary: "14 Dec · Wedding",
  muhurthamIso: "2026-12-14T06:30:00+05:30",
  intro: {
    blessingsLine: "With the blessings of our elders",
    subtitle: "Together with our beloved families, we invite you to share in our joy",
    tapPrompt: "Tap to Open Invitation",
  },
  families: {
    groomParents: {
      father: "Mr. K. Balakrishnan",
      mother: "Mrs. S. Leelavathi",
      label: "Groom's Parents",
    },
    brideParents: {
      father: "Mr. M. Ananthakumar",
      mother: "Mrs. A. Subha",
      label: "Bride's Parents",
    },
    invitationText:
      "With the blessings of our beloved families, we cordially invite you to celebrate this auspicious occasion.",
  },
  events: [
    {
      id: "reception",
      title: "RECEPTION",
      subtitle: "An Evening of Warmth, Music & Celebration",
      dayDate: "Sunday, 13 December 2026",
      timeRange: "6:30 PM – 9:30 PM",
      isoStart: "20261213T130000Z", // 6:30 PM IST
      isoEnd: "20261213T160000Z",   // 9:30 PM IST
      attireHint: "Festive Indian Silk & Evening Traditional",
      description:
        "Join us beneath warm lantern glow for an evening of blessings, festive dinner, and joyful celebration with family and friends.",
    },
    {
      id: "ceremony",
      title: "WEDDING CEREMONY",
      subtitle: "Subha Muhurtham & Sacred Vows",
      dayDate: "Monday, 14 December 2026",
      timeRange: "6:30 AM – 7:30 AM",
      isoStart: "20261214T010000Z", // 6:30 AM IST
      isoEnd: "20261214T020000Z",   // 7:30 AM IST
      attireHint: "Traditional Kanjeevaram & Classic South Indian",
      description:
        "Amid sacred Vedic chants, nadaswaram melodies, and fragrant jasmine garlands, two hearts unite in eternal companionship.",
    },
  ] satisfies WeddingEventItem[],
  venue: {
    name: "AARAV WEDDING HALL",
    addressLines: [
      "Near Amitha School,",
      "Nallampalayam,",
      "Coimbatore, Tamil Nadu, India.",
    ],
    fullAddress:
      "Aarav Wedding Hall, Near Amitha School, Nallampalayam, Coimbatore, Tamil Nadu, India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Aarav+Wedding+Hall+Near+Amitha+School+Nallampalayam+Coimbatore+Tamil+Nadu+India",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Aarav+Wedding+Hall+Nallampalayam+Coimbatore+Tamil+Nadu+India&output=embed",
  },
  gallery: [
    {
      id: "g1",
      src: "/images/gallery-1.jpg",
      alt: "Traditional South Indian floral mandap with roses, jasmine, and brass lamps",
      caption: "Sacred Mandap Adorned with Jasmine & Roses",
      category: "Mandap",
      aspect: "portrait",
    },
    {
      id: "g2",
      src: "/images/gallery-2.jpg",
      alt: "Bridal hands with intricate mehendi holding silk saree border and jasmine",
      caption: "Henna, Zari & Fresh Madurai Malli",
      category: "Tradition",
      aspect: "square",
    },
    {
      id: "g3",
      src: "/images/gallery-3.jpg",
      alt: "Traditional brass kuthuvilakku oil lamps glowing beside lotus flowers",
      caption: "Auspicious Glow of the Brass Vilakku",
      category: "Ritual",
      aspect: "portrait",
    },
    {
      id: "g4",
      src: "/images/gallery-4.jpg",
      alt: "Couple walking beneath a floral temple arch at twilight",
      caption: "A Lifetime Together Beneath the Floral Arch",
      category: "Promise",
      aspect: "landscape",
    },
    {
      id: "g5",
      src: "/images/gallery-5.jpg",
      alt: "Traditional South Indian wedding garlands woven from roses and jasmine",
      caption: "Handwoven Rose & Jasmine Muhurtham Garlands",
      category: "Garlands",
      aspect: "square",
    },
    {
      id: "g6",
      src: "/images/gallery-6.jpg",
      alt: "Grand evening reception courtyard with warm lanterns and floral arches",
      caption: "Twilight Courtyard Lanterns & Floral Arches",
      category: "Reception",
      aspect: "landscape",
    },
  ] satisfies GalleryItem[],
  rsvp: {
    // Set NEXT_PUBLIC_WHATSAPP_NUMBER in your environment (e.g. "91XXXXXXXXXX")
    // or replace this string with your family's WhatsApp number before deploying.
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    maxGuests: 8,
  },
  closing: {
    quote: "Your presence will make our celebration even more special.",
    signOff: "With love and gratitude,",
    coupleNames: "Hari & Nithya",
    compliments: "With best compliments from Friends and Family.",
  },
} as const;
