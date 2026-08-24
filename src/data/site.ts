// =====================================================================
// SITE-WIDE INFORMATION — the single place to edit contact details,
// social links, stats, and the contact-form service URL.
// Contact details, socials and budget ranges match the original
// fly-sub.com site (see reference/copy.md).
//
// HOW TO EDIT: change the text between the quotes and save. The site
// rebuilds automatically while `npm run dev` is running.
// =====================================================================

export const SITE = {
  name: 'Flying Submarine',
  tagline: 'Video Mapping & VR/AR Experts',

  // Used for search engines and social-share previews.
  description:
    'Flying Submarine is a creative technology studio in Beirut — projection mapping, VR/AR, holograms, laser shows, robotics, 3D printing, laser cutting and face tracking for brands and events worldwide.',

  // ---- Contact details (shown in the footer) ----
  address: 'Centre Dedeyan, Dawra, Beirut Lebanon',
  phone: '+961 71 049 676',

  // ---- Footer strapline (as on the original site) ----
  footerTagline: 'Projection Mapping & Virtual Reality Experts',
  footerBlurb:
    'We create what you have in mind, by combining technology, manufacturing & design.',

  // ---- Social links ----
  instagram: 'https://www.instagram.com/flyingsubmarinelb/',
  tiktok: 'https://www.tiktok.com/@flyingsubmarinelb',

  // ---- Contact form ----
  // TODO(required before launch): the form won't deliver messages until you do this!
  // 1. Create a free form at https://formspree.io (or a similar service).
  // 2. Copy the endpoint URL it gives you (looks like https://formspree.io/f/abcd1234).
  // 3. Paste it between the quotes below, replacing YOUR_FORM_ID.
  formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',

  // ---- Budget options offered in the contact form dropdown ----
  budgetOptions: [
    '$0 - $1000',
    '$1000 - $5000',
    '$5 000 - $10 000',
    '$10 000 - $20 000',
    '$20 000 - $50 000',
    '$50 000 - $100 000',
    'Above $100 000',
  ],

  // ---- "About us" statistics ----
  stats: [
    { value: '230+', label: 'Projects completed' },
    { value: '20+', label: 'Countries & more to come' },
    { value: '74', label: 'Satisfied clients' },
  ],
};
