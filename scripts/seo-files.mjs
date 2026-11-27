// Generates robots.txt, sitemap.xml (with image + video entries) and llms.txt
// from src/siteData.js so the content never drifts out of sync.
import { site, projects, faqs } from '../src/siteData.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Grouped so it is easy to see who is allowed in. Every bot is explicitly allowed.
const BOT_GROUPS = {
  'Search engines': [
    'Googlebot', 'Googlebot-Image', 'Googlebot-Video', 'Bingbot', 'BingPreview',
    'DuckDuckBot', 'Applebot', 'YandexBot', 'Baiduspider', 'Bravebot', 'Kagibot',
  ],
  'OpenAI (ChatGPT)': ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User'],
  'Anthropic (Claude)': ['ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Claude-Web', 'anthropic-ai'],
  'Google (Gemini / AI Overviews)': ['Google-Extended', 'Google-CloudVertexBot', 'GoogleOther'],
  'Perplexity': ['PerplexityBot', 'Perplexity-User'],
  'Microsoft (Copilot)': ['Bingbot', 'BingPreview'],
  'Meta (Llama / Meta AI)': ['Meta-ExternalAgent', 'Meta-ExternalFetcher', 'FacebookBot', 'facebookexternalhit'],
  'Apple (Siri / Apple Intelligence)': ['Applebot', 'Applebot-Extended'],
  'Amazon (Alexa / Rufus)': ['Amazonbot'],
  'Mistral, Cohere, DeepSeek, ByteDance, You.com, Phind, DuckDuckGo AI': [
    'MistralAI-User', 'cohere-ai', 'cohere-training-data-crawler', 'DeepSeekBot', 'Bytespider',
    'YouBot', 'PhindBot', 'DuckAssistBot',
  ],
  'Open datasets and research crawlers': ['CCBot', 'Diffbot', 'ImagesiftBot', 'Timpibot'],
  'Link previews (social / messaging)': ['LinkedInBot', 'Twitterbot', 'Slackbot', 'WhatsApp', 'TelegramBot', 'Discordbot'],
}

export function robotsTxt(base) {
  const seen = new Set()
  const bots = Object.entries(BOT_GROUPS)
    .map(([group, list]) => {
      const fresh = list.filter((bot) => !seen.has(bot))
      fresh.forEach((bot) => seen.add(bot))
      if (!fresh.length) return ''
      return `# ${group}\n${fresh.map((bot) => `User-agent: ${bot}\nAllow: /\n`).join('\n')}`
    })
    .filter(Boolean)
    .join('\n')
  return `# ${site.name} – ${site.jobTitle}, ${site.locality}, ${site.region}, India
# Search engines and AI assistants (ChatGPT, Claude, Gemini, Perplexity, Copilot,
# Meta AI, Apple, Mistral and others) are welcome to read, index and cite this site.
# To opt out of AI *training* only, change Allow to Disallow for:
# GPTBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent, anthropic-ai.

User-agent: *
Allow: /

${bots}
Sitemap: ${base}/sitemap.xml

# AI-readable summary of this site: ${base}/llms.txt
`
}

export function sitemapXml(base, today = new Date().toISOString().slice(0, 10)) {
  const videos = projects
    .map(
      (p) => `    <video:video>
      <video:thumbnail_loc>${esc(p.posterLarge)}</video:thumbnail_loc>
      <video:title>${esc(`${p.title} – AI video by ${site.name}`)}</video:title>
      <video:description>${esc(p.desc)}</video:description>
      <video:content_loc>${esc(p.original)}</video:content_loc>
      <video:publication_date>${p.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:uploader info="${base}/">${esc(site.name)}</video:uploader>
    </video:video>`,
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${base}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="en-IN" href="${base}/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/"/>
    <image:image>
      <image:loc>${base}/og-image.jpg</image:loc>
      <image:title>${esc(site.name)} – AI Content Creator</image:title>
    </image:image>
${videos}
  </url>
</urlset>
`
}

export function llmsTxt(base) {
  return `# ${site.name}

> ${site.description}

${site.name} is an ${site.jobTitle} based in ${site.locality}, ${site.region}, India. This is his official website.

## Key facts
- Role: ${site.jobTitle} at Kushmanda Cosmetics Pvt. Ltd.
- Location: ${site.locality}, ${site.region}, India (coordinates ${site.latitude}, ${site.longitude}; near Chandigarh)
- Areas served: ${site.areaServed.join(', ')}
- Education: MCA (AI & ML), Shoolini University, Solan (Aug 2024 – Jun 2026); BCA, Himachal Pradesh University, Shimla (Aug 2021 – Jun 2024)
- Languages: English (fluent), Hindi (native), Punjabi (conversational)
- Services: AI video ads, UGC-style videos, social media creatives, promotional concepts, copywriting, AI voiceovers and music, visual storytelling, brand and graphic design, web development
- Contact: ${site.email}
- Book a call: ${site.bookingUrl}

## Pages
- [Home](${base}/): about, skills, experience, selected video work, FAQ and contact

## Selected work
${projects.map((p) => `- ${p.title}: ${p.desc}`).join('\n')}

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`
}
