// =====================================================================
// CLIENTS & PARTNERS — the logos scrolling across the home page.
// These are the 26 real logos from the original fly-sub.com marquee,
// in the same order.
//
// HOW TO EDIT:
//  - Drop a logo file (PNG/SVG, ideally on transparent background)
//    into src/assets/images/clients/
//  - Add an import for it below, then add a { name, logo } line to the
//    CLIENTS list. Remove entries the same way.
// =====================================================================
import type { ImageMetadata } from 'astro';

import client01 from '../assets/images/clients/client-01.png';
import client02 from '../assets/images/clients/client-02.png';
import client03 from '../assets/images/clients/client-03.png';
import client04 from '../assets/images/clients/client-04.png';
import client05 from '../assets/images/clients/client-05.png';
import client06 from '../assets/images/clients/client-06.png';
import client07 from '../assets/images/clients/client-07.png';
import client08 from '../assets/images/clients/client-08.png';
import client09 from '../assets/images/clients/client-09.png';
import client10 from '../assets/images/clients/client-10.png';
import client11 from '../assets/images/clients/client-11.png';
import client12 from '../assets/images/clients/client-12.png';
import client13 from '../assets/images/clients/client-13.png';
import client14 from '../assets/images/clients/client-14.png';
import client15 from '../assets/images/clients/client-15.png';
import client16 from '../assets/images/clients/client-16.png';
import client17 from '../assets/images/clients/client-17.png';
import client18 from '../assets/images/clients/client-18.png';
import client19 from '../assets/images/clients/client-19.png';
import client20 from '../assets/images/clients/client-20.png';
import client21 from '../assets/images/clients/client-21.png';
import client22 from '../assets/images/clients/client-22.png';
import client23 from '../assets/images/clients/client-23.png';
import client24 from '../assets/images/clients/client-24.png';
import client25 from '../assets/images/clients/client-25.png';
import client26 from '../assets/images/clients/client-26.png';

export interface Client {
  name: string;
  logo: ImageMetadata;
}

export const CLIENTS: Client[] = [
  { name: 'Red Bull', logo: client01 },
  { name: 'Puma', logo: client02 },
  { name: 'Jägermeister', logo: client03 },
  { name: 'Toters', logo: client04 },
  { name: 'The Grand Factory', logo: client05 },
  { name: 'SGBL', logo: client06 },
  { name: 'Zaatar w Zeit', logo: client07 },
  { name: 'Picon', logo: client08 },
  { name: 'Johnnie Walker', logo: client09 },
  { name: 'Alfa', logo: client10 },
  { name: 'Bombay Sapphire', logo: client11 },
  { name: 'Faqra Catering', logo: client12 },
  { name: 'Publicis Groupe', logo: client13 },
  { name: 'Hopscotch Middle East', logo: client14 },
  { name: 'Fattal', logo: client15 },
  { name: 'Halter', logo: client16 },
  { name: 'Wicked Lasers', logo: client17 },
  { name: 'Client logo', logo: client18 },
  { name: 'M-Lab Corporation', logo: client19 },
  { name: 'Ollie Daze', logo: client20 },
  { name: "O'17 Dry Gin", logo: client21 },
  { name: 'Addmind Hospitality', logo: client22 },
  { name: 'Bio-Oil', logo: client23 },
  { name: 'Lorem Ipsum', logo: client24 },
  { name: 'Hybrid', logo: client25 },
  { name: '609', logo: client26 },
];
