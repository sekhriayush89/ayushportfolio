// Single source of truth for content that is used by the React app AND by the
// SEO generators (JSON-LD, sitemap, llms.txt). Edit here, rebuild, done.

export const CLOUD_NAME = 'dw8y3wzsg'
export const CLOUD_BASE = `https://res.cloudinary.com/${CLOUD_NAME}/video/upload`

export const site = {
  // Overridden at build time with the SITE_URL environment variable.
  url: 'https://ayushsekhri.in',
  name: 'Ayush Sekhri',
  title: 'Ayush Sekhri | AI Content Creator & Generative AI Video Creator in Mohali, India',
  description:
    'Ayush Sekhri is an AI Content Creator in Mohali, Punjab, India. AI video ads, UGC videos, social media creatives and generative AI visual storytelling for beauty, jewellery and lifestyle brands.',
  jobTitle: 'AI Content Creator',
  email: 'sekhriayush89@gmail.com',
  bookingUrl: 'https://cal.com/ayush-sekhri/30min',
  locality: 'Mohali',
  region: 'Punjab',
  country: 'IN',
  latitude: 30.7046,
  longitude: 76.7179,
  // Places he serves (for local / geo search and AI answers).
  areaServed: ['Mohali', 'Chandigarh', 'Panchkula', 'Punjab', 'India', 'Worldwide (remote)'],
  // Add your real profile links (LinkedIn, Instagram, Behance, GitHub...).
  // They are added to the Person schema as `sameAs`, which is the single most
  // useful signal for search engines and AI assistants to recognise you as an entity.
  profiles: [],
  keywords: [
    'Ayush Sekhri',
    'AI content creator',
    'AI video creator',
    'generative AI video creator',
    'AI content creator Chandigarh',
    'AI content creator Punjab',
    'hire AI content creator India',
    'AI video ads India',
    'UGC video creator',
    'AI ad creative',
    'AI content creator Mohali',
    'AI content creator India',
  ],
  knowsAbout: [
    'Generative AI',
    'AI video generation',
    'Prompt engineering',
    'UGC video',
    'Social media creatives',
    'Promotional content',
    'Copywriting',
    'Visual storytelling',
    'Motion graphics',
    'AI voiceovers and music',
    'Web development',
    'Brand and graphic design',
  ],
}

// Cloudinary delivery helpers -------------------------------------------------
// The portrait + banner (chroma-key videos) are streamed straight from
// Cloudinary, resized and compressed on the fly (q_auto, no audio, fixed width)
// so they load fast. If the optimized version is not ready yet, the player
// falls back to the original Cloudinary file. No local video copies needed.
// The hero intro is tiny (~190 KB) and still ships from /public/videos.
export const cloudVideo = (versionAndId, width) =>
  `${CLOUD_BASE}/q_auto,ac_none,w_${width}/${versionAndId}.mp4`

export const cloudOriginal = (versionAndId) => `${CLOUD_BASE}/${versionAndId}.mp4`

export const cloudPoster = (versionAndId, width = 720) =>
  `${CLOUD_BASE}/so_0,f_jpg,q_auto,w_${width}/${versionAndId}.jpg`

const keyed = (versionAndId, width) => ({
  cloud: cloudVideo(versionAndId, width),
  fallback: cloudOriginal(versionAndId),
})

export const localVideos = {
  intro: {
    cloud: '/videos/intro.mp4',
    fallback: '/videos/intro.mp4',
  },
  // "grpahic" is the (misspelled) public id of the portrait video on Cloudinary.
  portrait: keyed('v1794907358/grpahic', 720),
  banner: keyed('v1794907358/banner', 1280),
}

// The project videos (showreel), all hosted on Cloudinary.
export const projects = [
  { n: '01', id: 'v1794141134/souled_store', title: 'Souled Store', single: false, desc: 'Promotional video for Souled Store, created by Ayush Sekhri.' },
  { n: '02', id: 'v1794141117/born_16_kajal', title: 'Born16 Kajal', single: false, desc: 'Product video for Born16 Kajal, created by Ayush Sekhri.' },
  { n: '03', id: 'v1794141121/serum', title: 'Serum Ad', single: false, desc: 'Serum advertisement video created by Ayush Sekhri.' },
  { n: '04', id: 'v1794141149/born16', title: 'Born16 Ad', single: false, desc: 'Born16 advertisement video created by Ayush Sekhri.' },
  { n: '05', id: 'v1794141126/jewellery', title: 'Jewellery Ad', single: false, desc: 'Jewellery advertisement video created by Ayush Sekhri.' },
  { n: '06', id: 'v1794141140/jewellery2', title: 'Jewellery UGC', single: true, desc: 'Jewellery UGC-style video created by Ayush Sekhri.' },
  { n: '07', id: 'v1794141151/dotkeypromo', title: 'Dot & Key UGC', single: true, desc: 'Dot & Key UGC-style promotional video created by Ayush Sekhri.' },
  { n: '08', id: 'v1794141137/dot_and_key', title: 'Dot & Key Ad', single: false, desc: 'Dot & Key advertisement video created by Ayush Sekhri.' },
  { n: '09', id: 'v1794907339/animesh', title: 'Born16 Female UGC', single: false, desc: 'Born16 female UGC-style video created by Ayush Sekhri.' },
].map((p) => ({
  ...p,
  src: `${CLOUD_BASE}/q_auto,w_720/${p.id}.mp4`,
  poster: cloudPoster(p.id, 720),
  posterLarge: cloudPoster(p.id, 1280),
  original: `${CLOUD_BASE}/${p.id}.mp4`,
  uploadDate: '2026-11-08',
}))

// Visible FAQ (also emitted as FAQPage schema, so keep answers factual and
// identical to what is shown on the page).
export const faqs = [
  {
    q: 'Who is Ayush Sekhri?',
    a: 'Ayush Sekhri is a Creative AI Content Creator based in Mohali, Punjab, India. He works with generative AI tools to produce visual content, video ads, UGC videos, social media creatives, promotional concepts and copywriting.',
  },
  {
    q: 'Where is Ayush Sekhri based, and does he work with clients remotely?',
    a: 'Ayush Sekhri is based in Mohali, Punjab, India (near Chandigarh). He works with brands in Mohali, Chandigarh, across India and worldwide, remotely.',
  },
  {
    q: 'What services does Ayush Sekhri offer?',
    a: 'AI video ads and visuals, UGC-style videos, social media creatives, promotional concepts, copywriting, AI voiceovers and music, content creation, brand and graphic design, web development and creative AI solutions.',
  },
  {
    q: 'Which AI tools does Ayush Sekhri use?',
    a: 'ChatGPT, Gemini, Claude, Google Flow, Veo, Kling, Wan and other text-to-image and text-to-video models, plus ElevenLabs and Suno AI for audio, and Figma, Canva, Photoshop, Premiere Pro and CapCut for design and editing.',
  },
  {
    q: 'What is Ayush Sekhri’s background?',
    a: 'He is completing an MCA in AI & ML at Shoolini University, Solan (Aug 2024 – Jun 2026), holds a BCA from Himachal Pradesh University, Shimla, and works as an AI Content Creator at Kushmanda Cosmetics Pvt. Ltd.',
  },
  {
    q: 'Which brands has Ayush Sekhri created content for?',
    a: 'His work includes video content for Souled Store, Born16, Dot & Key, and jewellery and serum campaigns.',
  },
  {
    q: 'How can I hire or contact Ayush Sekhri?',
    a: 'Email sekhriayush89@gmail.com or book a free 30-minute meeting at cal.com/ayush-sekhri/30min.',
  },
]

export const abs = (path, base = site.url) => (path.startsWith('http') ? path : `${base}${path}`)

// JSON-LD graph ---------------------------------------------------------------
export function buildJsonLd(base = site.url) {
  const personId = `${base}/#person`
  const siteId = `${base}/#website`
  const pageId = `${base}/#webpage`
  const ogImage = `${base}/og-image.jpg`

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    url: `${base}/`,
    image: ogImage,
    jobTitle: site.jobTitle,
    description: site.description,
    email: `mailto:${site.email}`,
    homeLocation: {
      '@type': 'Place',
      name: `${site.locality}, ${site.region}, India`,
      geo: { '@type': 'GeoCoordinates', latitude: site.latitude, longitude: site.longitude },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    worksFor: { '@type': 'Organization', name: 'Kushmanda Cosmetics Pvt. Ltd.' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Shoolini University' },
      { '@type': 'CollegeOrUniversity', name: 'Himachal Pradesh University' },
    ],
    knowsAbout: site.knowsAbout,
    knowsLanguage: ['English', 'Hindi', 'Punjabi'],
    ...(site.profiles.length ? { sameAs: site.profiles } : {}),
  }

  const website = {
    '@type': 'WebSite',
    '@id': siteId,
    url: `${base}/`,
    name: site.name,
    inLanguage: 'en',
    publisher: { '@id': personId },
  }

  const webpage = {
    '@type': 'ProfilePage',
    '@id': pageId,
    url: `${base}/`,
    name: site.title,
    description: site.description,
    inLanguage: 'en',
    isPartOf: { '@id': siteId },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
    primaryImageOfPage: { '@type': 'ImageObject', url: ogImage, width: 1200, height: 630 },
    breadcrumb: { '@id': `${base}/#breadcrumb` },
  }

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${base}/#breadcrumb`,
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }],
  }

  const service = {
    '@type': 'ProfessionalService',
    '@id': `${base}/#service`,
    name: `${site.name} – AI Content Creation`,
    url: `${base}/`,
    image: ogImage,
    email: site.email,
    provider: { '@id': personId },
    areaServed: [
      { '@type': 'City', name: 'Mohali' },
      { '@type': 'City', name: 'Chandigarh' },
      { '@type': 'State', name: 'Punjab' },
      { '@type': 'Country', name: 'India' },
      'Worldwide',
    ],
    geo: { '@type': 'GeoCoordinates', latitude: site.latitude, longitude: site.longitude },
    availableLanguage: ['English', 'Hindi', 'Punjabi'],
    address: person.address,
    serviceType: [
      'AI video ads',
      'UGC video',
      'Social media creatives',
      'Promotional content',
      'Copywriting',
      'Brand and graphic design',
      'Web development',
    ],
  }

  const videos = projects.map((p) => ({
    '@type': 'VideoObject',
    '@id': `${base}/#video-${p.n}`,
    name: `${p.title} – AI video by ${site.name}`,
    description: p.desc,
    thumbnailUrl: [p.posterLarge],
    contentUrl: p.original,
    uploadDate: p.uploadDate,
    creator: { '@id': personId },
    inLanguage: 'en',
  }))

  const itemList = {
    '@type': 'ItemList',
    '@id': `${base}/#work`,
    name: `${site.name} – selected video work`,
    itemListElement: videos.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@id': v['@id'] },
    })),
  }

  const faq = {
    '@type': 'FAQPage',
    '@id': `${base}/#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [person, website, webpage, breadcrumb, service, itemList, ...videos, faq],
  }
}
