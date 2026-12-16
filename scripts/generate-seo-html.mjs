// Post-build step: generates a real, unique index.html per route with
// baked-in <title>/meta description/canonical/Open Graph/Twitter Card/JSON-LD
// tags. Social + chat link-unfurlers (Slack, WhatsApp, iMessage, Twitter,
// Facebook, Telegram) and most SEO crawlers do NOT execute JavaScript, so a
// single client-rendered index.html with generic tags is invisible to them.
// Real users still get the full React Router SPA once the JS bundle boots.
//
// Rather than surgically editing the built index.html (fragile — string
// collisions between the base URL and image URLs that start with it), this
// extracts the two build-specific pieces (hashed asset <script>/<link> tags,
// and the <body> markup) from Vite's output and reconstructs a fresh <head>
// around them for each route.
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GUIDES, guidePlainText } from '../src/content/guides.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '..', 'dist');
const SITE_URL = 'https://jubafashionhub.link';

const PAGES = [
  {
    // Paid-traffic entry point. Given its own tags so a link shared from an ad
    // (or forwarded on WhatsApp) previews with the offer rather than the
    // generic storefront blurb.
    route: '/start',
    outFile: 'start/index.html',
    title: 'Free Delivery in Juba Today | Perfumes, Skincare & Hair Care',
    description:
      'Original perfumes, skincare and hair care delivered free across Juba in under 120 minutes. Pay cash on delivery — you only pay when it reaches your hands.',
    image: '/images/juba_fashion_hub_logo.jpg',
  },
  {
    route: '/',
    outFile: 'index.html',
    title: 'Juba Fashion Hub | Authentic Perfumes & Skincare in Juba, South Sudan',
    description:
      'Shop 100% authentic Afnan 9PM, Rasasi Hawas fragrances and CeraVe skincare in Juba, South Sudan. Free express delivery, pay on delivery, and an AI shopping assistant to help you choose.',
    image: '/images/juba_fashion_hub_logo.jpg',
    geo: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'OnlineStore',
      name: 'Juba Fashion Hub',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/juba_fashion_hub_logo.jpg`,
      image: `${SITE_URL}/images/juba_fashion_hub_logo.jpg`,
      telephone: '+211911267703',
      priceRange: '$$',
      address: { '@type': 'PostalAddress', addressLocality: 'Juba', addressCountry: 'SS' },
      areaServed: 'Juba, South Sudan',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Collections',
        itemListElement: [
          { '@type': 'OfferCatalog', name: 'The 9 Collection', url: `${SITE_URL}/collections/9pm` },
          { '@type': 'OfferCatalog', name: 'Rasasi Hawas Collection', url: `${SITE_URL}/collections/hawas` },
          { '@type': 'OfferCatalog', name: "Bade'e Al Oud Collection", url: `${SITE_URL}/collections/badee-al-oud` },
          { '@type': 'OfferCatalog', name: 'CeraVe Skincare Collection', url: `${SITE_URL}/collections/cerave` },
          { '@type': 'OfferCatalog', name: 'Medix 5.5 Body Care Collection', url: `${SITE_URL}/collections/medix` },
        ],
      },
    },
  },
  {
    route: '/collections/9pm',
    outFile: 'collections/9pm/index.html',
    title: 'The 9 Collection by Afnan | Juba Fashion Hub',
    description:
      'Shop the legendary Afnan 9PM Collection — 9PM Rebel, Elixir, Classic, 9AM Dive & Pour Femme. 100% authentic 100ml EDP, free express delivery across Juba.',
    image: '/images/9pm_rebel.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'The 9 Collection by Afnan',
      url: `${SITE_URL}/collections/9pm`,
      itemListElement: [
        { '@type': 'Product', position: 1, name: '9PM Rebel by Afnan', image: `${SITE_URL}/images/9pm_rebel.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '40' } },
        { '@type': 'Product', position: 2, name: '9PM Elixir by Afnan', image: `${SITE_URL}/images/9pm_elixir.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '40' } },
        { '@type': 'Product', position: 3, name: '9PM Black (Classic) by Afnan', image: `${SITE_URL}/images/9pm_classic_black.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '35' } },
        { '@type': 'Product', position: 4, name: '9AM Dive by Afnan', image: `${SITE_URL}/images/9am_dive.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '40' } },
        { '@type': 'Product', position: 5, name: '9PM Pour Femme by Afnan', image: `${SITE_URL}/images/9pm_pour_femme.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '35' } },
      ],
    },
  },
  {
    route: '/collections/hawas',
    outFile: 'collections/hawas/index.html',
    title: 'Rasasi Hawas Collection | Juba Fashion Hub',
    description:
      'Shop the Rasasi Hawas Collection — Hawas for Him, Ice, Black, Fire & Pink. 100% authentic 100ml EDP, free express delivery across Juba.',
    image: '/images/hawas_for_him.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Rasasi Hawas Collection',
      url: `${SITE_URL}/collections/hawas`,
      itemListElement: [
        { '@type': 'Product', position: 1, name: 'Hawas for Him by Rasasi', image: `${SITE_URL}/images/hawas_for_him.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '35' } },
        { '@type': 'Product', position: 2, name: 'Hawas Ice by Rasasi', image: `${SITE_URL}/images/hawas_ice.png`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '35' } },
        { '@type': 'Product', position: 3, name: 'Hawas Black by Rasasi', image: `${SITE_URL}/images/hawas_black.png`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '35' } },
        { '@type': 'Product', position: 4, name: 'Hawas Fire by Rasasi', image: `${SITE_URL}/images/hawas_fire.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '35' } },
        { '@type': 'Product', position: 5, name: 'Hawas Pink by Rasasi', image: `${SITE_URL}/images/hawas_pink.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '35' } },
      ],
    },
  },
  {
    route: '/collections/cerave',
    outFile: 'collections/cerave/index.html',
    title: 'CeraVe Skincare Collection | Juba Fashion Hub',
    description:
      'Shop dermatologist-developed CeraVe skincare — cleansers, toner, moisturizers & retinol serum. 100% authentic imports, free express delivery across Juba.',
    image: '/images/cerave_foaming_cleanser.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'CeraVe Skincare Collection',
      url: `${SITE_URL}/collections/cerave`,
      itemListElement: [
        { '@type': 'Product', position: 1, name: 'CeraVe Foaming Facial Cleanser', image: `${SITE_URL}/images/cerave_foaming_cleanser.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '25' } },
        { '@type': 'Product', position: 2, name: 'CeraVe Acne Control Cleanser', image: `${SITE_URL}/images/cerave_acne_cleanser.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '25' } },
        { '@type': 'Product', position: 3, name: 'CeraVe Renewing SA Cleanser', image: `${SITE_URL}/images/cerave_renewing_sa_cleanser.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '25' } },
        { '@type': 'Product', position: 4, name: 'CeraVe Hydrating Cleanser', image: `${SITE_URL}/images/cerave_hydrating_cleanser.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '25' } },
        { '@type': 'Product', position: 5, name: 'CeraVe Resurfacing Retinol Serum', image: `${SITE_URL}/images/cerave_retinol_serum.jpg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '20' } },
      ],
    },
  },
  {
    route: '/collections/badee-al-oud',
    outFile: 'collections/badee-al-oud/index.html',
    title: "Bade'e Al Oud Collection by Lattafa | Juba Fashion Hub",
    description:
      "Shop the Lattafa Bade'e Al Oud Collection — Black, Amethyst, Sublime, Noble Blush & White. 100% authentic 100ml EDP, free express delivery across Juba.",
    image: '/images/oud_black.png',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: "Bade'e Al Oud Collection",
      url: `${SITE_URL}/collections/badee-al-oud`,
      itemListElement: [
        { '@type': 'Product', position: 1, name: "Bade'e Al Oud Black", image: `${SITE_URL}/images/oud_black.png`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '40' } },
        { '@type': 'Product', position: 2, name: "Bade'e Al Oud Amethyst", image: `${SITE_URL}/images/oud_amethyst.png`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '40' } },
        { '@type': 'Product', position: 3, name: "Bade'e Al Oud Sublime", image: `${SITE_URL}/images/oud_sublime.png`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '40' } },
        { '@type': 'Product', position: 4, name: "Bade'e Al Oud Noble Blush", image: `${SITE_URL}/images/oud_noble_blush.png`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '40' } },
        { '@type': 'Product', position: 5, name: "Bade'e Al Oud White", image: `${SITE_URL}/images/oud_white.png`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '40' } },
      ],
    },
  },
  {
    route: '/collections/medix',
    outFile: 'collections/medix/index.html',
    title: 'Medix 5.5 Body Care Collection | Juba Fashion Hub',
    description:
      'Shop the Medix 5.5 Body Lotion Collection — Vitamin C + Turmeric, Argan Oil + Vitamin E, Retinol + Ferulic Acid, and Hyaluronic Acid + Cica. 100% authentic imports, free express delivery across Juba.',
    image: '/images/medix_placeholder.svg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Medix 5.5 Body Care Collection',
      url: `${SITE_URL}/collections/medix`,
      itemListElement: [
        { '@type': 'Product', position: 1, name: 'Medix 5.5 Vitamin C + Turmeric Body Lotion', image: `${SITE_URL}/images/medix_placeholder.svg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '25' } },
        { '@type': 'Product', position: 2, name: 'Medix 5.5 Argan Oil + Vitamin E Body Cream', image: `${SITE_URL}/images/medix_placeholder.svg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '25' } },
        { '@type': 'Product', position: 3, name: 'Medix 5.5 Retinol + Ferulic Acid Age Rewind Body Cream', image: `${SITE_URL}/images/medix_placeholder.svg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '25' } },
        { '@type': 'Product', position: 4, name: 'Medix 5.5 Hyaluronic Acid + Cica Body Cream', image: `${SITE_URL}/images/medix_placeholder.svg`, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '25' } },
      ],
    },
  },
  ...[
    ['head-shoulders', 'Head & Shoulders Anti-Dandruff Collection', 'Shop Head & Shoulders 190ml anti-dandruff shampoos in Juba. Silk & Smooth, Total Care, Extra Volume and Daily Clean at $15 each.', '/images/head_shoulders_placeholder.svg'],
    ['nivea-shower-gel', 'Nivea Men Shower Gel Collection', 'Shop Nivea Men 250ml shower gels in Juba. Seven refreshing body-care formulas at $20 each with free express delivery.', '/images/nivea_shower_gel_placeholder.svg'],
    ['khamrah', 'Lattafa Khamrah Collection', 'Shop authentic Lattafa Khamrah, Khamrah Qahwa and Khamrah Dukhan fragrances with free express delivery across Juba.', '/images/khamrah_placeholder.svg'],
    ['signature-men', 'Signature Fragrances for Men', 'Explore authentic Lattafa signature fragrances for men in Juba, with bold, fresh, spicy and oud options plus fast delivery.', '/images/signature_men_placeholder.svg'],
    ['nivea-face-wash', 'Nivea Men Face Wash Collection', 'Shop Nivea Men 100g face washes in Juba: Dark Spot Reduction, Deep Impact and All-In-1 Charcoal at $15 each.', '/images/nivea_face_wash_placeholder.svg'],
    ['dove-beauty-bars', 'Dove Beauty Bar Collection', 'Shop Dove 135g Beauty Bars in Juba: Original, Pink, Serum and Cocoa Butter variants at $6 each.', '/images/dove_soap_placeholder.svg'],
    ['signature-women', 'Signature Fragrances for Women', 'Explore authentic Lattafa signature fragrances for women in Juba, from fruity florals to gourmand and oud favorites.', '/images/signature_women_placeholder.svg'],
    ['nivea-spray', 'Nivea Deodorant Spray Collection', 'Shop Nivea Deodorant Spray in Juba — Dry Comfort, Black & White Invisible, Protect & Care, Fresh Natural, Men Sensitive and Women Fresh Power. 6 variants at $7 each, or bundle all 6 for just $35.', '/images/nivea_spray_dry_comfort.png'],
    ['nivea-lotion', 'Nivea Body Lotion Collection', 'Shop Nivea Body Lotion in Juba — Aloe Hydration, Express Hydration, Soft Milk and Cocoa Butter. 4 deeply moisturising variants at $13 each, with free express delivery.', '/images/nivea_lotion_aloe_hydration.png'],
    ['calvin-klein', 'Calvin Klein Collection', 'Buy authentic Calvin Klein fragrances in Juba — CK One 100ml and 200ml, plus Eternity for Men. Free delivery across Juba, cash on delivery.', '/images/ck_one.jpg'],
    ['designer', 'Designer Fragrances', 'Buy Dior Sauvage, J\'adore, Fahrenheit, Bleu de Chanel, Creed Aventus, Hugo Man and Hersh Lahab in Juba. Sealed bottles, free delivery inside Juba, cash on delivery.', '/images/dior_sauvage_edp.jpg'],
  ['pantene', 'Pantene Pro-V Shampoo Collection', 'Shop Pantene Pro-V Shampoo in Juba — Anti-Dandruff, Classic Clean, Moisture Renewal, Smooth & Sleek, Volume & Fullness, and Repair & Protect. 6 variants at $8 each with free express delivery.', '/images/pantene_anti_dandruff.jpg'],
  ].map(([slug, name, description, image]) => ({
    route: `/collections/${slug}`,
    outFile: `collections/${slug}/index.html`,
    title: `${name} | Juba Fashion Hub`,
    description,
    image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name,
      url: `${SITE_URL}/collections/${slug}`,
      isPartOf: { '@type': 'WebSite', name: 'Juba Fashion Hub', url: SITE_URL },
    },
  })),
  {
    route: '/blog',
    outFile: 'blog/index.html',
    title: 'Guides to authentic perfume in Juba and East Africa | Juba Fashion Hub',
    description:
      'Practical guides from a Juba perfume shop: how to buy a real bottle in South Sudan, what original means across East Africa, and which scents hold up in the heat.',
    image: '/images/juba_fashion_hub_logo.jpg',
    geo: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Juba Fashion Hub perfume guides',
      description: 'Buying guides for authentic perfume in Juba, South Sudan, written for shoppers across East Africa.',
      url: `${SITE_URL}/blog`,
      publisher: { '@type': 'Organization', name: 'Juba Fashion Hub', url: SITE_URL },
      blogPost: GUIDES.map((guide) => ({
        '@type': 'BlogPosting',
        headline: guide.title,
        url: `${SITE_URL}/blog/${guide.slug}`,
        datePublished: guide.date,
      })),
    },
  },
  ...GUIDES.map((guide) => ({
    route: `/blog/${guide.slug}`,
    outFile: `blog/${guide.slug}/index.html`,
    title: `${guide.title} | Juba Fashion Hub`,
    description: guide.description,
    image: '/images/juba_fashion_hub_logo.jpg',
    ogType: 'article',
    published: guide.date,
    geo: true,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: guide.title,
        description: guide.description,
        datePublished: guide.date,
        dateModified: guide.date,
        inLanguage: 'en',
        articleBody: guidePlainText(guide),
        author: { '@type': 'Organization', name: 'Juba Fashion Hub', url: SITE_URL },
        publisher: {
          '@type': 'Organization',
          name: 'Juba Fashion Hub',
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/juba_fashion_hub_logo.jpg` },
        },
        mainEntityOfPage: `${SITE_URL}/blog/${guide.slug}`,
        contentLocation: { '@type': 'Place', name: guide.place },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  })),
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHead(page, assetTags) {
  const absoluteImage = page.image.startsWith('http') ? page.image : `${SITE_URL}${page.image}`;
  const canonicalUrl = `${SITE_URL}${page.route}`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const ogType = page.ogType || 'website';
  const blocks = (Array.isArray(page.jsonLd) ? page.jsonLd : page.jsonLd ? [page.jsonLd] : [])
    .filter(Boolean)
    .map((ld) => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
    .join('\n    ');
  const geo = page.geo
    ? `<meta name="geo.region" content="SS" />
    <meta name="geo.placename" content="Juba, South Sudan" />
    <meta name="geo.position" content="4.8594;31.5713" />
    <meta name="ICBM" content="4.8594, 31.5713" />`
    : '';
  const published = page.published
    ? `<meta property="article:published_time" content="${page.published}" />`
    : '';

  return `<meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="theme-color" content="#B24BF3" />
    <link rel="canonical" href="${canonicalUrl}" />

    <!-- Open Graph -->
    <meta property="og:type" content="${ogType}" />
    ${geo}
    ${published}
    <meta property="og:site_name" content="Juba Fashion Hub" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${absoluteImage}" />
    <meta property="og:locale" content="en_US" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${absoluteImage}" />

    <!-- Favicons -->
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="512x512" href="/favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

    ${blocks}
    ${assetTags}`;
}

function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = readFileSync(templatePath, 'utf-8');

  // Vite hoists the hashed module script + stylesheet link into <head>.
  // Extract that block so we can carry it into every generated page as-is.
  const scriptMatch = template.match(/<script type="module"[^>]*><\/script>/);
  const styleMatch = template.match(/<link rel="stylesheet"[^>]*>/);
  if (!scriptMatch) {
    throw new Error('generate-seo-html: could not find built module <script> tag in dist/index.html');
  }
  const assetTags = [scriptMatch[0], styleMatch ? styleMatch[0] : ''].filter(Boolean).join('\n    ');

  // Extract the exact built <body>...</body> (just the #root mount div).
  const bodyMatch = template.match(/<body[\s\S]*<\/body>/);
  if (!bodyMatch) {
    throw new Error('generate-seo-html: could not find <body> in dist/index.html');
  }
  const bodyBlock = bodyMatch[0];

  for (const page of PAGES) {
    const outPath = path.join(distDir, page.outFile);
    mkdirSync(path.dirname(outPath), { recursive: true });
    const html = `<!doctype html>
<html lang="en">
  <head>
    ${buildHead(page, assetTags)}
  </head>
  ${bodyBlock}
</html>
`;
    writeFileSync(outPath, html);
    console.log(`SEO: wrote ${page.outFile} for ${page.route}`);
  }
}

main();
