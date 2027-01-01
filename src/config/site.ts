// Business details and shared links — single source for every component.
import { withBase } from '../lib/url';

export const SITE = {
  name: 'Laughing Earth',
  tagline: 'Gardens that grow. Gifts that grow.',
  brandLine:
    'At Laughing Earth, we believe that plants have the power to bring joy, peace, and beauty to every space.',
  phoneDisplay: '+91 86681 96940',
  phoneHref: 'tel:+918668196940',
  whatsappNumber: '918668196940',
  /** The Landscaping side has its own number (client, Dec 2026); Eco Favours keeps the one above. */
  landscaping: {
    phoneDisplay: '+91 76958 14300',
    phoneHref: 'tel:+917695814300',
    whatsappNumber: '917695814300',
  },
  email: 'info@laughingearthchennai.com',
  instagram: 'https://www.instagram.com/laughingearth_plantshop/',
  address: {
    street: '8B, Sastha Nagar Annex, opposite Thathan Kuppam lake, Rajiv Gandhi Nagar',
    locality: 'Villivakkam',
    city: 'Chennai',
    region: 'Tamil Nadu',
    postalCode: '600049',
    country: 'IN',
  },
  /** The client's own Google Maps listing, "Laughing Earth - Plant shop" */
  maps: {
    embed:
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15542.971654749037!2d80.1998953!3d13.1154662!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267a21a24990b%3A0x84501a87df0b7923!2sLaughing%20Earth%20-%20Plant%20shop!5e0!3m2!1sen!2sin',
    link: 'https://www.google.com/maps?cid=9534149582008318243',
  },
  credit: { name: 'Pick your Pixel', label: 'Designed & Developed by Pick your Pixel' },
} as const;

export type Theme = 'landscaping' | 'gifts';

/** Click-to-chat link with a URL-encoded, pre-filled message. */
export function whatsappLink(message: string, number: string = SITE.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** The same, to the Landscaping side's own number. */
export const landscapingWhatsappLink = (message: string) => whatsappLink(message, SITE.landscaping.whatsappNumber);

export const WHATSAPP_MESSAGES = {
  general: "Hi Laughing Earth! I'd like to know more about your landscaping and return gifts.",
  landscaping: "Hi Laughing Earth! I'd like to discuss a landscaping project.",
  gifts: "Hi Laughing Earth! I'd like a quote for eco-friendly return gifts.",
} as const;

export const NAV = {
  landscaping: { href: withBase('/landscaping'), label: 'Landscaping' },
  gifts: { href: withBase('/return-gifts'), label: 'Return Gifts' },
  about: { href: withBase('/about'), label: 'About' },
  contact: { href: withBase('/contact'), label: 'Contact' },
} as const;

export const POLICIES = [
  { slug: 'terms', href: withBase('/terms'), label: 'Terms & Conditions' },
  { slug: 'privacy', href: withBase('/privacy'), label: 'Privacy Policy' },
  { slug: 'returns', href: withBase('/returns'), label: 'Returns & Refunds' },
  { slug: 'disclaimer', href: withBase('/disclaimer'), label: 'Disclaimer' },
] as const;
