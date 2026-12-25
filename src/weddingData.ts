export interface WeddingInfo {
  groom: string;
  bride: string;
  weddingDate: string;
  weddingDateFormatted: string;
  ceremonyTime: string;
  ceremonyVenue: string;
  ceremonyAddress: string;
  receptionTime: string;
  receptionVenue: string;
  receptionAddress: string;
  dressCode: string;
  rsvpDeadline: string;
  rsvpContact: string;
  rsvpEmail: string;
  invitationMessage: string;
  invitationMessagePart2: string;
  closingMessage: string;
  closingSubtext: string;
}

export const WEDDING_DETAILS: WeddingInfo = {
  groom: "Adam Williams",
  bride: "Jamie Anderson",
  weddingDate: "Saturday, 20 June 2027",
  weddingDateFormatted: "JUNE 20, 2027",
  ceremonyTime: "4:30 PM",
  ceremonyVenue: "The Grand Rose Estate",
  ceremonyAddress: "1200 Rosewood Avenue, Beverly Hills, California, USA",
  receptionTime: "7:00 PM",
  receptionVenue: "The Grand Rose Ballroom",
  receptionAddress: "1200 Rosewood Avenue, Beverly Hills, California, USA",
  dressCode: "Black Tie",
  rsvpDeadline: "1 June 2027",
  rsvpContact: "Olivia Williams",
  rsvpEmail: "rsvp@adamandjamie.example",
  invitationMessage:
    "Together with their families, Adam and Jamie joyfully invite you to celebrate their wedding day.",
  invitationMessagePart2:
    "Your presence will make their special day even more memorable.",
  closingMessage: "With love, Adam & Jamie.",
  closingSubtext: "We cannot wait to celebrate with you.",
};

export interface SceneConfig {
  id: number;
  name: string;
  videoSrc: string;
  durationInSeconds: number;
  badge?: string;
  title?: string;
  subtitle?: string;
  italicQuote?: string;
  familyIntro?: string;
  groom?: string;
  ampersand?: string;
  bride?: string;
  date?: string;
  time?: string;
  venue?: string;
  address?: string;
  dressCode?: string;
  invitationP1?: string;
  invitationP2?: string;
  closingP1?: string;
  closingP2?: string;
  rsvpDeadline?: string;
  rsvpContact?: string;
  rsvpEmail?: string;
  accentNote?: string;
}

export const SCENES: SceneConfig[] = [
  {
    id: 1,
    name: "The Enchanted Garden",
    videoSrc: "/videos/scene-01-enchanted-garden.mp4",
    durationInSeconds: 8.04,
    badge: "AN ENCHANTED BEGINNING",
    title: "An Enchanted Beginning",
    subtitle: "A Celebration of Love",
    accentNote: "Scroll to Discover",
  },
  {
    id: 2,
    name: "The Garden Gate",
    videoSrc: "/videos/scene-02-garden-gate.mp4",
    durationInSeconds: 8.04,
    badge: "CHAPTER ONE",
    italicQuote: "Some stories are written in the stars, others bloom in the garden.",
  },
  {
    id: 3,
    name: "The Magical Floral Arch",
    videoSrc: "/videos/scene-03-floral-arch.mp4",
    durationInSeconds: 8.04,
    badge: "TOGETHER WITH THEIR FAMILIES",
    familyIntro: "Together with their families",
    groom: "Adam Williams",
    ampersand: "&",
    bride: "Jamie Anderson",
  },
  {
    id: 4,
    name: "The Flower Details",
    videoSrc: "/videos/scene-04-flower-details.mp4",
    durationInSeconds: 8.04,
    badge: "PURE DEVOTION",
    italicQuote: "Two hearts. One beautiful journey.",
  },
  {
    id: 5,
    name: "The Floating Petals",
    videoSrc: "/videos/scene-05-floating-petals.mp4",
    durationInSeconds: 8.04,
    badge: "EVERLASTING BLOOM",
    italicQuote: "A love that grows more beautiful with every passing moment.",
  },
  {
    id: 6,
    name: "The Romantic Garden Fountain",
    videoSrc: "/videos/scene-06-romantic-fountain.mp4",
    durationInSeconds: 8.04,
    badge: "HONOR OF YOUR PRESENCE",
    italicQuote: "Join us as we celebrate a lifetime of love.",
  },
  {
    id: 7,
    name: "The Wedding Ceremony Aisle",
    videoSrc: "/videos/scene-07-ceremony-aisle.mp4",
    durationInSeconds: 8.04,
    badge: "THE CEREMONY",
    title: "THE WEDDING CEREMONY",
    date: "Saturday, 20 June 2027",
    time: "4:30 PM",
    venue: "The Grand Rose Estate",
    address: "1200 Rosewood Avenue, Beverly Hills, California",
  },
  {
    id: 8,
    name: "The Luxury Reception Table",
    videoSrc: "/videos/scene-08-luxury-reception.mp4",
    durationInSeconds: 8.04,
    badge: "THE RECEPTION",
    title: "THE CELEBRATION CONTINUES",
    time: "Reception — 7:00 PM",
    venue: "The Grand Rose Ballroom",
    dressCode: "Dress Code — Black Tie",
  },
  {
    id: 9,
    name: "The Enchanted Tree",
    videoSrc: "/videos/scene-09-enchanted-tree.mp4",
    durationInSeconds: 8.04,
    badge: "ETERNAL PROMISE",
    italicQuote: "May our story bloom forever.",
  },
  {
    id: 10,
    name: "The Wedding Rings",
    videoSrc: "/videos/scene-10-wedding-rings.mp4",
    durationInSeconds: 8.04,
    badge: "ENDLESS LOVE",
    italicQuote: "Two lives. One love. Forever.",
  },
  {
    id: 11,
    name: "The Grand Invitation Setting",
    videoSrc: "/videos/scene-11-grand-invitation.mp4",
    durationInSeconds: 8.04,
    badge: "CORDIAL INVITATION",
    invitationP1:
      "Together with their families, Adam and Jamie joyfully invite you to celebrate their wedding day.",
    invitationP2:
      "Your presence will make their special day even more memorable.",
  },
  {
    id: 12,
    name: "The Final Fairytale Reveal",
    videoSrc: "/videos/scene-12-fairytale-reveal.mp4",
    durationInSeconds: 8.04,
    badge: "THE UNION",
    title: "ADAM WILLIAMS & JAMIE ANDERSON",
    date: "Saturday, 20 June 2027",
    time: "4:30 PM",
    venue: "The Grand Rose Estate",
    address: "Beverly Hills, California",
    closingP1: "With love, Adam & Jamie.",
    closingP2: "We cannot wait to celebrate with you.",
    rsvpDeadline: "Kindly RSVP by 1 June 2027",
    rsvpContact: "Contact: Olivia Williams",
    rsvpEmail: "rsvp@adamandjamie.example",
  },
];
