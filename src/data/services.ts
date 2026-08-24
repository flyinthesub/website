// =====================================================================
// SERVICES — the 8 cards in the home page "Our services" grid.
// Titles, order and descriptions match the original fly-sub.com site
// (see reference/copy.md).
//
// HOW TO EDIT:
//  - Change a title/description: edit the text between the quotes.
//  - Swap an image: drop the new file in src/assets/images/services/,
//    then update the matching import path below.
//  - Add a 9th service: copy one whole { ... } block, paste it before
//    the closing ], and add an import for its image.
// =====================================================================
import type { ImageMetadata } from 'astro';

import vrAr from '../assets/images/services/vr-ar.jpg';
import holograms from '../assets/images/services/holograms.jpg';
import threeDPrinting from '../assets/images/services/3d-printing.jpg';
import faceTracking from '../assets/images/services/face-tracking.jpg';
import projectionMapping from '../assets/images/services/projection-mapping.jpg';
import laserCutting from '../assets/images/services/laser-cutting.jpg';
import robotics from '../assets/images/services/robotics.jpg';
import laserShows from '../assets/images/services/laser-shows.jpg';

export interface Service {
  title: string;
  description: string;
  image: ImageMetadata;
}

export const SERVICES: Service[] = [
  {
    title: 'Virtual & Augmented Reality',
    description:
      'We strive to keep your clients at the forefront of immersive experiences, and our services include VR games, 360 virtual tours, 360 car interiors, 360 photography, and virtual reality experiences. We have developed multiple augmented reality solutions, inclusive of one platform based on multiplayer learning which is AR-enabled.',
    image: vrAr,
  },
  {
    title: 'Holograms',
    description:
      'Disrupt visual communication as we know it with a three-dimensional image formed by the latest technology. Create, display & manage 3D visuals, which resemble holograms floating in mid-air.',
    image: holograms,
  },
  {
    title: '3D Printing',
    description:
      'With the 3D printing technology, we turn your designs and ideas into prototypes, faster and cheaper than traditional fabrication. We offer small production solutions by 3D printing with various materials such as PLA, ABS, carbon fiber...',
    image: threeDPrinting,
  },
  {
    title: 'Face Recognition & Tracking',
    description:
      'Wide audience is getting adopted to Face Tracking technology which allows them to change their appearance using filters, trying makeup and even securing their device. This technology can be used by businesses from various different sectors such as security, opticians, cosmetics etc.',
    image: faceTracking,
  },
  {
    title: '3D & Projection Mapping',
    description:
      'Playing with light and design through projection mapping can convert all surfaces into a canvas and create a jaw-dropping immersive experience for an audience. We use machine vision to aid in profiling objects in three dimensions to map them with our 4K projectors.',
    image: projectionMapping,
  },
  {
    title: 'Laser Engraving & Cutting',
    description:
      'Use our laser engraving services to add that extra professional touch to custom promotional products, personalized gifts for corporate events, or any other creation! We can Laser Cut and Laser Engrave a vast range of materials — our trusted suppliers’ or yours.',
    image: laserCutting,
  },
  {
    title: 'Robotics & Automation',
    description:
      'Robotics is an interdisciplinary branch of computer science and engineering. Robotics involves design, construction, operation, and use of robots. The goal of robotics is to design machines that can help and assist humans.',
    image: robotics,
  },
  {
    title: 'Laser Show & Mapping',
    description:
      'We have the latest lasers to customize and accommodate your needs for the best laser show. Building mappings, car mappings, games on huge facades — you name it, we do it.',
    image: laserShows,
  },
];
