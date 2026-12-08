/**
 * Central configuration for the wedding invitation.
 * Edit names, dates, venue, and events cleanly here or in src/data/events.ts.
 */

export interface ResponsiveAsset {
  fallback: string;
  avifSrcSet: string;
  webpSrcSet: string;
  sizes: string;
  width: number;
  height: number;
}

export const WEDDING_IMAGES = {
  doliProcession: "/images/doli-procession.png",
  heroCouple: "/images/hero-couple.jpg",
  venuePalace: "/images/venue-palace.jpg",
  eventHaldi: "/images/event-haldi.jpg",
  eventMehendi: "/images/event-mehendi.jpg",
  eventSangeet: "/images/event-sangeet.jpg",
  eventWedding: "/images/event-wedding.jpg",
  eventReception: "/images/event-reception.jpg",
} as const;

export function makeEventPhotoAsset(stem: string): ResponsiveAsset {
  return {
    fallback: `/images/${stem}.jpg`,
    avifSrcSet: `/images/${stem}-480.avif 480w, /images/${stem}-840.avif 840w`,
    webpSrcSet: `/images/${stem}-480.webp 480w, /images/${stem}-840.webp 840w`,
    sizes: "(max-width: 768px) 92vw, 320px",
    width: 840,
    height: 564,
  };
}

export const WEDDING_RESPONSIVE_IMAGES = {
  doliProcession: {
    fallback: WEDDING_IMAGES.doliProcession,
    avifSrcSet: "/images/doli-procession-640.avif 640w, /images/doli-procession.avif 1024w",
    webpSrcSet: "/images/doli-procession-640.webp 640w, /images/doli-procession.webp 1024w",
    sizes: "(max-width: 640px) 92vw, 640px",
    width: 1024,
    height: 682,
  },
  heroCouple: {
    fallback: WEDDING_IMAGES.heroCouple,
    avifSrcSet: "/images/hero-couple-640.avif 640w, /images/hero-couple-1024.avif 1024w",
    webpSrcSet: "/images/hero-couple-640.webp 640w, /images/hero-couple-1024.webp 1024w",
    sizes: "(max-width: 1024px) 92vw, 512px",
    width: 1024,
    height: 572,
  },
  venuePalace: {
    fallback: WEDDING_IMAGES.venuePalace,
    avifSrcSet: "/images/venue-palace-480.avif 480w, /images/venue-palace-840.avif 840w",
    webpSrcSet: "/images/venue-palace-480.webp 480w, /images/venue-palace-840.webp 840w",
    sizes: "(max-width: 1024px) 92vw, 512px",
    width: 840,
    height: 564,
  },
} as const satisfies Record<string, ResponsiveAsset>;

export const WEDDING_CONFIG = {
  blessing: {
    ganeshInvocation: "॥ श्री गणेशाय नमः ॥",
    shubhVivah: "॥ शुभ विवाह ॥",
  },
  couple: {
    groom: "Aarav",
    groomFull: "Aarav Singh Rathore",
    groomParents: "Son of Kavita & Vikramaditya Rathore",
    bride: "Meera",
    brideFull: "Meera Devi Sharma",
    brideParents: "Daughter of Sunita & Rajeshwar Sharma",
    displayNames: "Aarav & Meera",
    initials: "A & M",
  },
  date: {
    display: "15 February 2027",
    location: "Jaipur, Rajasthan",
    isoTarget: "2027-02-15T18:00:00+05:30",
    calendarStartUtc: "20270215T123000Z",
    calendarEndUtc: "20270215T180000Z",
  },
  opening: {
    invitationLine:
      "Together with our families, we joyfully invite you to celebrate our wedding.",
    ctaLabel: "View Invitation",
    skipLabel: "Skip",
  },
  invitation: {
    eyebrow: "Shubh Vivah",
    formalOpening: "With the blessings of our families",
    formalInviteText:
      "Request the honour of your presence to bless the union of Aarav & Meera in Jaipur.",
  },
  venue: {
    eyebrow: "Wedding Venue",
    name: "Surya Mahal Heritage Haveli",
    addressLine1: "Amer Fort Road, Near Jal Mahal Promenade",
    addressLine2: "Jaipur, Rajasthan 302002",
    arrivalNote: "40 min from Jaipur Airport · Complimentary valet & hotel transfers",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Amer+Fort+Road+Jaipur+Rajasthan+302002",
    directionsLabel: "Open in Google Maps",
  },
  rsvp: {
    eyebrow: "RSVP",
    title: "Kindly Respond",
    subtitle: "Please confirm your presence by 10 January 2027.",
    maxGuests: 6,
  },
  closing: {
    message: "We look forward to celebrating with you in Jaipur.",
    replayLabel: "Replay Opening",
  },
  share: {
    title: "Aarav & Meera — Wedding Invitation | 15 February 2027",
    text: "Join us in Jaipur on 15 February 2027 to celebrate the wedding of Aarav & Meera:",
  },
} as const;
