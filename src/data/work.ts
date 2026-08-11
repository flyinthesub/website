// =====================================================================
// OUR WORK — the videos in the home page carousel.
//
// HOW TO EDIT:
//  - Each { ... } block is one carousel card.
//  - `video`: path to an .mp4 inside public/videos/ (e.g.
//    '/videos/my-project.mp4'). Set to null while there's no file yet —
//    the card then shows just the poster image.
//  - `poster`: the preview image shown before the video plays.
//
// TODO(placeholder): no videos are downloaded yet (network to Framer was
// blocked) and titles are invented. Run the asset swap described in
// PLACEHOLDERS.md, drop the .mp4 files into public/videos/, then fill
// in the `video` fields below.
// =====================================================================
import type { ImageMetadata } from 'astro';

import poster01 from '../assets/posters/work-01.png';
import poster02 from '../assets/posters/work-02.png';
import poster03 from '../assets/posters/work-03.png';
import poster04 from '../assets/posters/work-04.png';
import poster05 from '../assets/posters/work-05.png';
import poster06 from '../assets/posters/work-06.png';

export interface WorkItem {
  title: string;
  /** Path to a video in public/videos/, or null for poster-only. */
  video: string | null;
  poster: ImageMetadata;
}

export const WORK: WorkItem[] = [
  { title: 'Building projection mapping', video: null, poster: poster01 },
  { title: 'Immersive VR experience', video: null, poster: poster02 },
  { title: 'Holographic product launch', video: null, poster: poster03 },
  { title: 'Laser show', video: null, poster: poster04 },
  { title: 'Interactive installation', video: null, poster: poster05 },
  { title: 'Kinetic robotics build', video: null, poster: poster06 },
];
