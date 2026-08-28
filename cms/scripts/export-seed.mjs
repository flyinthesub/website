// =====================================================================
// EXPORT SEED — one-time bridge from the pre-CMS codebase to Strapi.
// ---------------------------------------------------------------------
// Reads the old hand-edited content (src/data/*.ts and the blog markdown
// files) and writes cms/seed/content.json — the committed, human-readable
// import source that cms/src/seed/ loads into Strapi.
//
// This exists so the migration is reproducible: delete the database, run
// the seeder, and you get exactly the site that was here before.
//
// It is only useful while src/data/*.ts still exists. Once the migration
// is done, content.json is the source of truth and this script is history.
//
// Run with:  node cms/scripts/export-seed.mjs
// =====================================================================
import { build } from 'esbuild';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SEED_OUT = path.join(ROOT, 'cms/seed/content.json');

// ---------------------------------------------------------------------
// Load the TypeScript data modules.
// They import images (`import vrAr from '../assets/images/services/vr-ar.jpg'`),
// which Node can't do — so esbuild bundles them with a plugin that turns
// every image import into the string path we want in the seed file.
// ---------------------------------------------------------------------
const mediaPathPlugin = {
  name: 'media-paths',
  setup(b) {
    b.onResolve({ filter: /\.(jpg|jpeg|png|svg|webp|avif)$/ }, (args) => ({
      path: path.resolve(args.resolveDir, args.path),
      namespace: 'media',
    }));
    b.onLoad({ filter: /.*/, namespace: 'media' }, (args) => {
      // src/assets/images/services/vr-ar.jpg  ->  media/images/services/vr-ar.jpg
      const rel = path.relative(path.join(ROOT, 'src/assets'), args.path);
      return { contents: `export default ${JSON.stringify(`media/${rel}`)};`, loader: 'js' };
    });
  },
};

async function loadDataModules() {
  const result = await build({
    stdin: {
      contents: `
        export { SITE } from '${path.join(ROOT, 'src/data/site.ts')}';
        export { SERVICES } from '${path.join(ROOT, 'src/data/services.ts')}';
        export { CLIENTS } from '${path.join(ROOT, 'src/data/clients.ts')}';
        export { WORK } from '${path.join(ROOT, 'src/data/work.ts')}';
        export { RENTAL } from '${path.join(ROOT, 'src/data/rental.ts')}';
      `,
      resolveDir: ROOT,
      loader: 'js',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    plugins: [mediaPathPlugin],
  });

  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  return import(dataUrl);
}

// ---------------------------------------------------------------------
// Blog markdown: split frontmatter from body.
// The frontmatter here is a fixed, simple shape (five known keys), so a
// full YAML parser would be overkill.
// ---------------------------------------------------------------------
function parseMarkdown(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error('missing frontmatter');
  const [, frontmatter, rest] = match;

  const data = {};
  for (const line of frontmatter.split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (
      (value.startsWith("'") && value.endsWith("'")) ||
      (value.startsWith('"') && value.endsWith('"'))
    ) {
      value = value.slice(1, -1);
    }
    data[kv[1]] = value;
  }

  // Drop the "how to add a post" HTML comment that lives in one of the files —
  // it was editing guidance for the file-based workflow that Strapi replaces.
  const body = rest.replace(/^\s*<!--[\s\S]*?-->\s*/, '').trim();
  return { data, body };
}

/** '../../assets/images/blog/x.jpg' (relative to a post) -> 'media/images/blog/x.jpg' */
const assetRef = (ref) =>
  `media/${path.relative('src/assets', path.normalize(path.join('src/content/blog', ref)))}`;

// ---------------------------------------------------------------------
// Categories and tags.
//
// The rebuilt site had neither — they come from the Website Map (§4.4,
// §4.5), which records the four categories the live Framer site uses, and
// the tags it could read off the rendered pages. Where the map records
// tags verbatim they are used verbatim; the rest are drawn from each
// post's own subject matter and are the safe thing to edit in Strapi.
// ---------------------------------------------------------------------
const BLOG_META = {
  'projection-mapping-for-events': {
    category: 'Projection Mapping',
    tags: ['PROJECTION MAPPING', 'IMMERSIVE EXPERIENCES', 'EVENT TECHNOLOGY'],
    related: ['holograms-for-events', 'interactive-walls-floors-tunnels'],
  },
  'holograms-for-events': {
    category: 'Event Technology',
    tags: ['HOLOGRAMS', 'EVENT TECHNOLOGY'],
    related: ['projection-mapping-for-events', 'ar-mirrors-for-events'],
  },
  'ar-mirrors-for-events': {
    category: 'AR Experiences',
    tags: ['AR MIRRORS', 'IMMERSIVE EXPERIENCES'],
    related: ['interactive-walls-floors-tunnels', 'holograms-for-events'],
  },
  'interactive-walls-floors-tunnels': {
    category: 'Interactive Screen',
    tags: ['INTERACTIVE WALL', 'IMMERSIVE EXPERIENCES'],
    related: ['ar-mirrors-for-events', 'projection-mapping-for-events'],
  },
};

async function loadPosts() {
  const dir = path.join(ROOT, 'src/content/blog');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.md'));
  const posts = [];

  for (const file of files.sort()) {
    const slug = file.replace(/\.md$/, '');
    const { data, body } = parseMarkdown(await readFile(path.join(dir, file), 'utf8'));
    const meta = BLOG_META[slug];
    if (!meta) throw new Error(`No category/tag mapping for post "${slug}"`);

    // Collect the inline images so the seeder knows what to upload, and
    // rewrite the markdown to a token the seeder swaps for the real
    // media-library URL once each file is uploaded.
    const inlineImages = [];
    const markdown = body.replace(/!\[([^\]]*)\]\((\.\.[^)]*)\)/g, (_, alt, ref) => {
      const asset = assetRef(ref);
      inlineImages.push(asset);
      return `![${alt}](@@media:${asset}@@)`;
    });

    posts.push({
      slug,
      title: data.title,
      excerpt: data.description,
      publishedDate: data.pubDate,
      cover: assetRef(data.cover),
      coverAlt: data.coverAlt ?? '',
      category: meta.category,
      tags: meta.tags,
      relatedPosts: meta.related,
      inlineImages,
      body: markdown,
    });
  }

  return posts.sort(
    (a, b) => new Date(b.publishedDate).valueOf() - new Date(a.publishedDate).valueOf()
  );
}

// ---------------------------------------------------------------------
// Assemble.
// ---------------------------------------------------------------------
const { SITE, SERVICES, CLIENTS, WORK, RENTAL } = await loadDataModules();
const posts = await loadPosts();

const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---------------------------------------------------------------------
// Page copy.
//
// Unlike the collections above, this text has no data file to read: it was
// written straight into the .astro components. It is transcribed here once
// so that Strapi becomes its home, and the components stop carrying copy.
// Source components are named against each block.
// ---------------------------------------------------------------------
const heading = (eyebrow, title) => ({ eyebrow, title });

const pages = {
  // src/components/home/*.astro + src/components/ContactForm.astro
  homePage: {
    heroEyebrow: 'Creative technology studio — Beirut',
    heroHeadlineLine1: 'Video Mapping',
    heroHeadlineAccent: '&',
    heroHeadlineLine2: 'VR/AR Experts',
    heroIntro:
      'We create what you have in mind, by combining technology, manufacturing & design.',
    heroBackground: 'media/images/hero/hero-bg.jpg',
    heroBackgroundAlt: '',
    scrollCueLabel: 'Scroll down',
    scrollCueTarget: '#services',

    servicesHeading: heading('Our services', 'Services'),

    whatWeDoHeading: heading('Flying Submarine', 'What we do'),
    whatWeDoBody: [
      'We offer integrated software & custom-built hardware solutions to meet your needs.',
      '',
      'Our installations can be customized to any size, and can be easily installed at your chosen location with just a simple plug-and-play setup. Our services are designed to enhance your brand engagement and we are equipped to handle even the most complex or simple inventions.',
    ].join('\n'),
    whatWeDoFootnote: 'Beirut → worldwide',

    workHeading: heading('Selected projects', 'Our work'),
    workIntro: [
      '→ Customize, adapt & evolve in our innovation Hub.',
      '',
      '→ Anything is possible. We create everything, from the design to the actual product.',
    ].join('\n'),
    workCtaLabel: 'Start a new project',
    workCtaHref: '/#contact',

    rentalTeaserHeading: heading('Rental', 'Rent our equipment'),
    rentalTeaserBody:
      'Discover our rental catalogue with a large selection of projectors, screens, monitors, touchscreens and webcams.',
    rentalTeaserCtaLabel: 'Rental catalogue →',
    rentalTeaserCtaHref: '/rental',
    rentalTeaserImage: 'media/images/rental/rental-teaser.jpg',
    rentalTeaserImageAlt: 'Vortex tunnel — one of our ready-made rental installations',

    blogHeading: heading('Blog posts', 'Our latest blog post'),
    blogAllPostsLabel: 'All posts →',

    clientsHeading: heading('Clients & partners', 'People we got the chance to work with'),

    aboutHeading: heading('Since 2019', 'About us'),
    aboutBody: [
      'Flying Submarine was founded in 2019 by a team of designers, developers, and skilled workers to meet the demands of a rapidly evolving world. As digital technology experts, we specialize in creating innovative and unique experiences, from design and prototyping to the final product. We don\u2019t shy away from challenges and embrace new frontiers, as we bring imaginations to life.',
      '',
      'Our bold approach and commitment to excellence make us the go-to partner for both personal and business projects. At Flying Submarine, we offer a one-of-a-kind experience by incorporating cutting-edge technology into every project.',
      '',
      'So whether it\u2019s a personal project or a business venture, let us help you bring your ideas to life without any limits.',
    ].join('\n'),

    contactHeading: heading('Contact', 'We reply within a day'),
    contactSubmitLabel: 'Contact now',
    contactSuccessMessage: 'Thanks — your message is with us. We reply within a day.',
    contactErrorMessage:
      'Something went wrong sending your message. Please try again, or call us on the number in the footer.',
  },

  // src/pages/rental.astro
  rentalPage: {
    heading: heading('Rental', 'Rent our equipment'),
    ctaHeading: heading('Availability & pricing', 'Tell us about your event'),
    ctaBody:
      "Rates depend on dates and duration — get in touch and we'll send you a quote the same day.",
    ctaPrimaryLabel: 'Request a quote',
    ctaPrimaryHref: '/#contact',
    seo: {
      metaTitle: 'Rent Our Equipment',
      metaDescription:
        'Rent projectors, screens, LED panels, touchscreens, computing power, sensors and ready-made installations in Lebanon — professional AV equipment with support from the Flying Submarine team.',
    },
  },

  // src/pages/blog/index.astro
  blogPage: {
    heading: heading('Blog', 'Blog posts'),
    seo: {
      metaTitle: 'Blog',
      metaDescription:
        'Stories and ideas from the Flying Submarine studio: projection mapping, VR/AR, interactive installations and creative technology.',
    },
  },

  // src/pages/404.astro
  notFoundPage: {
    title: '404',
    body: "This page doesn't exist — it may have been moved, or the address has a typo.",
    ctaLabel: 'Back to home',
    ctaHref: '/',
  },
};

const content = {
  global: {
    siteName: SITE.name,
    tagline: SITE.tagline,
    metaDescription: SITE.description,
    // The image shown when the site is shared on social media.
    ogImage: 'media/images/og.png',
    footerTagline: SITE.footerTagline,
    footerBlurb: SITE.footerBlurb,
    address: SITE.address,
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`,
    phone: SITE.phone,
    copyright: `All rights reserved.`,
    // src/components/Header.astro — the seven destinations in the nav bar
    // (site map GLB-01). Five are anchors on the home page.
    navLinks: [
      { label: 'Services', href: '/#services' },
      { label: 'Work', href: '/#work' },
      { label: 'Rental', href: '/rental' },
      { label: 'Clients', href: '/#clients' },
      { label: 'About', href: '/#about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/#contact' },
    ],
    socialLinks: [
      { platform: 'Instagram', url: SITE.instagram },
      { platform: 'TikTok', url: SITE.tiktok },
    ],
    legalLinks: [],
    budgetOptions: SITE.budgetOptions.map((label) => ({ label })),
    stats: SITE.stats.map((s) => ({ value: s.value, label: s.label })),
  },

  services: SERVICES.map((s, i) => ({
    title: s.title,
    description: s.description,
    image: s.image,
    order: i + 1,
  })),

  clients: CLIENTS.map((c, i) => ({ name: c.name, logo: c.logo, order: i + 1 })),

  workItems: WORK.map((w, i) => ({
    title: w.title,
    // '/videos/work-01.mp4' -> 'videos/work-01.mp4' (relative to cms/seed/)
    video: w.video ? w.video.replace(/^\/videos\//, 'videos/') : null,
    poster: w.poster,
    order: i + 1,
  })),

  rentalCategories: RENTAL.map((category, i) => ({
    name: category.name,
    slug: slugify(category.name),
    order: i + 1,
    items: category.items.map((item) => ({ name: item.name, image: item.image })),
  })),

  blogCategories: [...new Set(posts.map((p) => p.category))].map((name) => ({
    name,
    slug: slugify(name),
  })),

  posts,

  ...pages,
};

await writeFile(SEED_OUT, JSON.stringify(content, null, 2) + '\n');

console.log(`Wrote ${path.relative(ROOT, SEED_OUT)}`);
console.log(
  `  ${content.services.length} services · ${content.clients.length} clients · ` +
    `${content.workItems.length} work items`
);
console.log(
  `  ${content.rentalCategories.length} rental categories · ` +
    `${content.rentalCategories.reduce((n, c) => n + c.items.length, 0)} rental items`
);
console.log(
  `  ${content.posts.length} posts · ${content.blogCategories.length} blog categories · ` +
    `${content.global.budgetOptions.length} budget options · ${content.global.stats.length} stats`
);
