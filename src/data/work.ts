// =====================================================================
// OUR WORK — the videos in the home page carousel.
// These are the 10 real project videos from the original fly-sub.com
// site (all portrait / phone-format footage).
//
// HOW TO EDIT:
//  - Each { ... } block is one carousel card.
//  - `video`: path to an .mp4 inside public/videos/. Set to null to
//    show just the poster image.
//  - `poster`: the preview image shown before the video plays.
//  - Titles are short descriptions of the footage (the original site
//    shows the videos without captions).
// =====================================================================
import type { ImageMetadata } from 'astro';

import poster01 from '../assets/posters/work-01.jpg';
import poster02 from '../assets/posters/work-02.jpg';
import poster03 from '../assets/posters/work-03.jpg';
import poster04 from '../assets/posters/work-04.jpg';
import poster05 from '../assets/posters/work-05.jpg';
import poster06 from '../assets/posters/work-06.jpg';
import poster07 from '../assets/posters/work-07.jpg';
import poster08 from '../assets/posters/work-08.jpg';
import poster09 from '../assets/posters/work-09.jpg';
import poster10 from '../assets/posters/work-10.jpg';

export interface WorkItem {
  title: string;
  /** Path to a video in public/videos/, or null for poster-only. */
  video: string | null;
  poster: ImageMetadata;
}

export const WORK: WorkItem[] = [
  { title: 'Mapped sculpture projection', video: '/videos/work-01.mp4', poster: poster01 },
  { title: 'Garden laser & light show', video: '/videos/work-02.mp4', poster: poster02 },
  { title: 'AR mirror activation', video: '/videos/work-03.mp4', poster: poster03 },
  { title: 'Façade projection mapping', video: '/videos/work-04.mp4', poster: poster04 },
  { title: 'Product reveal hologram', video: '/videos/work-05.mp4', poster: poster05 },
  { title: 'Flame & laser installation', video: '/videos/work-06.mp4', poster: poster06 },
  { title: 'Interactive particle floor', video: '/videos/work-07.mp4', poster: poster07 },
  { title: 'Projection-mapped art piece', video: '/videos/work-08.mp4', poster: poster08 },
  { title: 'Video-mapped retail boxes', video: '/videos/work-09.mp4', poster: poster09 },
  { title: 'Building mapping — nature theme', video: '/videos/work-10.mp4', poster: poster10 },
];
