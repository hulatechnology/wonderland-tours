export interface TourStop {
  title: string;
  detail?: string;
  optional?: boolean; // an add-on or a choice rather than a fixed stop
  highlight?: boolean; // a star stop, marked in gold on the timeline
}

export interface TourOption {
  label: string; // "Full Day", "Half Day", "Constantia route"...
  hours: string; // "8 to 9 hours"
  start?: string; // "Starts 8:30 am, flexible"
  fromZAR: number | null; // per person; null = price on request
  priceNote?: string; // e.g. "Transport only"
  familyPrice?: number; // flat price for a family of 4, shown as a gold badge
  whatAwaits?: string[];
}

export interface Photo {
  src: string;
  alt: string;
  place: string;
  position?: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Tour {
  slug: string;
  name: string;
  image: string; // "" = photo still to come from the client (shows a numbered empty space)
  imagePosition?: string;
  tag: string; // short label shown on the card photo
  featured?: boolean; // shown as the wide card at the top of the tour grids
  tagline: string;
  highlights: string[];
  intro: string;
  stops: TourStop[];
  options: TourOption[];
  included: string[];
  notIncluded: string[];
  extras?: string[];
  bring: string[];
  faqs: Faq[];
  notes?: string[];
  alerts?: string[]; // things guests must know, shown in a gold box near the top
  gallery: Photo[];
  priceOnRequest?: boolean;
  standardPricing?: boolean; // shows the usual per-person rules (min 2, discounts, supplement)
}
