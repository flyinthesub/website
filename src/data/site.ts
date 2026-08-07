// =====================================================================
// SITE-WIDE INFORMATION — the single place to edit contact details,
// social links, stats, and the contact-form service URL.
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
  // TODO(placeholder): replace with the exact street address shown on the current site's footer.
  address: 'Beirut, Lebanon',
  // TODO(placeholder): replace with the real phone number (format it exactly as you want it displayed).
  phone: '+961 00 000 000',

  // ---- Social links ----
  // Found via search — please verify this is your Instagram account.
  instagram: 'https://www.instagram.com/flyingsubmarinelb/',
  // TODO(placeholder): paste your real TikTok profile URL.
  tiktok: 'https://www.tiktok.com/@flyingsubmarinelb',

  // ---- Contact form ----
  // TODO(required before launch): the form won't deliver messages until you do this!
  // 1. Create a free form at https://formspree.io (or a similar service).
  // 2. Copy the endpoint URL it gives you (looks like https://formspree.io/f/abcd1234).
  // 3. Paste it between the quotes below, replacing YOUR_FORM_ID.
  formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',

  // ---- Budget options offered in the contact form dropdown ----
  // TODO(verify): adjust these ranges to match the live site's dropdown.
  budgetOptions: [
    'Under $1,000',
    '$1,000 – $5,000',
    '$5,000 – $20,000',
    '$20,000+',
    'Not sure yet',
  ],

  // ---- "About us" statistics ----
  stats: [
    { value: '230+', label: 'Projects completed' },
    { value: '20+', label: 'Countries' },
    { value: '74', label: 'Happy clients' },
  ],
};
