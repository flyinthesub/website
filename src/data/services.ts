// =====================================================================
// SERVICES — the 8 cards in the home page "Our services" grid.
//
// HOW TO EDIT:
//  - Change a title/description: edit the text between the quotes.
//  - Swap an image: drop the new file in src/assets/images/services/,
//    then update the matching import path below.
//  - Add a 9th service: copy one whole { ... } block, paste it before
//    the closing ], and add an import for its image.
//
// TODO(placeholder): descriptions were written fresh — compare with the
// live site's wording once reference/copy.md exists (see PLACEHOLDERS.md).
// =====================================================================
import type { ImageMetadata } from 'astro';

import projectionMapping from '../assets/images/services/projection-mapping.png';
import vrAr from '../assets/images/services/vr-ar.png';
import holograms from '../assets/images/services/holograms.png';
import laserShows from '../assets/images/services/laser-shows.png';
import robotics from '../assets/images/services/robotics.png';
import threeDPrinting from '../assets/images/services/3d-printing.png';
import laserCutting from '../assets/images/services/laser-cutting.png';
import faceTracking from '../assets/images/services/face-tracking.png';

export interface Service {
  title: string;
  description: string;
  image: ImageMetadata;
}

export const SERVICES: Service[] = [
  {
    title: '3D & Projection Mapping',
    description:
      'We turn buildings, stages and objects into moving canvases — pixel-perfect projections for launches, festivals and permanent installations.',
    image: projectionMapping,
  },
  {
    title: 'Virtual & Augmented Reality',
    description:
      'Custom VR and AR experiences, from virtual showrooms and 360° tours to multiplayer AR platforms that put your audience inside the story.',
    image: vrAr,
  },
  {
    title: 'Holograms',
    description:
      'Holographic displays and fans that make products, characters and speakers float in mid-air — impossible to walk past.',
    image: holograms,
  },
  {
    title: 'Laser Shows',
    description:
      'Beam shows and laser mapping synchronized to sound, designed and operated by our team for concerts, ceremonies and city events.',
    image: laserShows,
  },
  {
    title: 'Robotics & Automation',
    description:
      'Kinetic installations, robotic arms and custom automation that bring physical motion to brand activations and exhibitions.',
    image: robotics,
  },
  {
    title: '3D Printing',
    description:
      'Rapid prototyping and large-format 3D printing — props, scale models and production parts, from file to finished object.',
    image: threeDPrinting,
  },
  {
    title: 'Laser Cutting & Engraving',
    description:
      'Precision laser cutting and engraving across wood, acrylic, metal and more, for signage, decor and custom fabrication.',
    image: laserCutting,
  },
  {
    title: 'Face Tracking',
    description:
      'Camera-based face tracking and interactive mirrors that react to visitors in real time — playful, shareable, unforgettable.',
    image: faceTracking,
  },
];
