/**
 * Companies we have worked with, shown as a scrolling logo strip in the Portfolio section.
 * Only add a client here with their permission to show their logo.
 * logo:   path under /public: the logo in its original colours on a transparent
 *         background; the strip adds the 3D depth in CSS (.logo-3d).
 * height: display height in px on desktop (wide logos lower, square logos taller,
 *         so they look balanced). Mobile shows them at 75%.
 * glow:   optional strength of the blue glow behind the logo (default 0.16);
 *         higher for dark logos so they stand out on the dark site.
 */
export const clients = [
  { name: 'Ghanatva LegTech Pvt. Ltd.', logo: '/clients/ghanatva-legtech.webp', height: 80 },
  { name: 'NexPrime Realty', logo: '/clients/nexprime-realty.webp', height: 50, glow: 0.4 },
  { name: 'OAM Enterprises', logo: '/clients/oam-enterprises.webp', height: 80 },
  { name: 'House of Mandala Art', logo: '/clients/house-of-mandala-art.webp', height: 56, glow: 0.3 },
]
