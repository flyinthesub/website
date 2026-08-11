// =====================================================================
// RENTAL CATALOGUE — the equipment categories on the /rental page.
//
// HOW TO EDIT:
//  - Each { ... } block is one category card.
//  - `items` is the list of individual products shown inside the card —
//    add/remove lines freely.
//  - To add a category: copy a whole block, add an image import for it.
//
// TODO(placeholder): the category names match the live site, but the
// individual items/specs are invented stand-ins — replace them with
// your real inventory (see PLACEHOLDERS.md).
// =====================================================================
import type { ImageMetadata } from 'astro';

import projectors from '../assets/images/rental/projectors.png';
import screens from '../assets/images/rental/screens.png';
import monitors from '../assets/images/rental/monitors.png';
import touchscreens from '../assets/images/rental/touchscreens.png';
import webcams from '../assets/images/rental/webcams.png';

export interface RentalCategory {
  name: string;
  description: string;
  image: ImageMetadata;
  items: string[];
}

export const RENTAL: RentalCategory[] = [
  {
    name: 'Projectors',
    description:
      'From compact event projectors to high-brightness units for building façades and large venues.',
    image: projectors,
    items: [
      'Full HD projector — 5,000 lumens',
      'Laser projector — 10,000 lumens',
      'Large-venue laser projector — 20,000 lumens',
      'Short-throw lens options',
    ],
  },
  {
    name: 'Screens',
    description:
      'Projection screens for every setup: fast-fold frames, tripods and rear-projection surfaces.',
    image: screens,
    items: [
      'Fast-fold screen 3×2 m (front/rear)',
      'Fast-fold screen 4×3 m (front/rear)',
      'Tripod screen 2×2 m',
    ],
  },
  {
    name: 'Monitors',
    description:
      'Professional displays for exhibitions, stages and conference rooms — with stands and cabling.',
    image: monitors,
    items: ['43" Full HD display', '55" 4K display', '65" 4K display', 'Floor stands & wall mounts'],
  },
  {
    name: 'Touchscreens',
    description:
      'Interactive displays for kiosks, showrooms and activations — multi-touch, plug-and-play.',
    image: touchscreens,
    items: ['32" multi-touch display', '55" multi-touch display', 'Kiosk enclosures'],
  },
  {
    name: 'Webcams',
    description:
      'Streaming and conferencing cameras for hybrid events, with tripods and USB extensions.',
    image: webcams,
    items: ['4K PTZ camera', 'Full HD webcam', 'Tripods & mounts'],
  },
];
