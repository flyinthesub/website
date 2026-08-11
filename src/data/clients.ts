// =====================================================================
// CLIENTS & PARTNERS — the logos scrolling across the home page.
//
// HOW TO EDIT:
//  - Drop a logo file (SVG or PNG, ideally light/white on transparent)
//    into src/assets/images/clients/
//  - Add an import for it below, then add a { name, logo } line to the
//    CLIENTS list. Remove entries the same way.
//
// TODO(placeholder): these are generated stand-in wordmarks — replace
// with the real client logos (see PLACEHOLDERS.md).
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

export interface Client {
  name: string;
  logo: ImageMetadata;
}

export const CLIENTS: Client[] = [
  { name: 'Client 01', logo: client01 },
  { name: 'Client 02', logo: client02 },
  { name: 'Client 03', logo: client03 },
  { name: 'Client 04', logo: client04 },
  { name: 'Client 05', logo: client05 },
  { name: 'Client 06', logo: client06 },
  { name: 'Client 07', logo: client07 },
  { name: 'Client 08', logo: client08 },
  { name: 'Client 09', logo: client09 },
  { name: 'Client 10', logo: client10 },
];
