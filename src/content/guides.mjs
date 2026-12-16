// Buying guides for the storefront and for the static SEO pages.
// Kept as plain JS so the React app and scripts/generate-seo-html.mjs
// can share one source of titles, answers and article text.

export const SITE_URL = 'https://jubafashionhub.link';
export const PHONE_DISPLAY = '+211 911 267 703';
export const PHONE_TEL = '+211911267703';

export const GUIDES = [
  {
    slug: 'buy-authentic-perfume-in-juba',
    title: 'How to buy authentic perfume in Juba',
    description:
      'A practical guide to buying a real bottle in Juba, South Sudan: what to check before you pay, how cash on delivery works, and where Juba Fashion Hub delivers.',
    date: '2026-12-16',
    place: 'Juba, South Sudan',
    region: 'South Sudan',
    sections: [
      {
        heading: 'Start with a seller you can call back',
        paragraphs: [
          'In Juba, a real bottle is one that arrives sealed, matches the box, and comes from a shop that will answer the phone after the rider has left. Juba Fashion Hub imports perfume and personal care into its own warehouse in Juba and delivers free across the city, usually in under two hours. You pay cash, in US dollars or South Sudanese pounds, when the order reaches you.',
          'That last part matters. If you have to pay a stranger in the market before you open the box, you have no way to refuse a bottle that looks wrong. Cash on delivery lets you look at the seal, the cap and the print before the money changes hands.',
        ],
      },
      {
        heading: 'What to check on the doorstep',
        paragraphs: [
          'Look at the cellophane. A genuine retail box is wrapped evenly, with straight seams, not a loose bag of plastic. The bottle should sit tight in the tray. Crooked caps, cloudy glass, and labels that peel at a corner are reasons to send it back.',
          'Read the name on the box against the name you ordered. Lattafa, Rasasi and Afnan each have flankers that look similar and smell different. Khamrah is not Khamrah Qahwa. 9PM Rebel is not 9PM Elixir. If the box says a different name, it is the wrong product even if the juice smells pleasant.',
          'A price that is far below every other shop in Juba is a warning, not a bargain. Refilled bottles and copied boxes are sold beside real ones in open markets across the city. A fair Juba price for the Lattafa and Rasasi bottles on this shop is usually in the tens of dollars, not a few dollars.',
        ],
      },
      {
        heading: 'Where the rider actually goes',
        paragraphs: [
          'Delivery covers Juba: Munuki, Tongping, Gudele, Hai Cinema and the rest of town. It does not cover other cities in South Sudan, and it does not cover Nairobi, Kampala or the rest of East Africa. If someone offers “Juba Fashion Hub” delivery outside Juba, that is not this shop.',
          'Orders are taken on the site, on WhatsApp, or by calling +211 911 267 703. The shop is open every day from 9:00 in the morning to 4:30 in the afternoon. If the day’s riders have finished, the order goes out on the next dispatch.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I pay when the perfume arrives in Juba?',
        a: 'Yes. For a Juba address you pay cash, in USD or SSP, when the rider arrives. You do not pay in advance.',
      },
      {
        q: 'How fast is delivery inside Juba?',
        a: 'Free delivery across Juba is usually under two hours, while riders are still out. The shop dispatches from 9:00 to 16:30 every day.',
      },
      {
        q: 'Do you deliver outside Juba?',
        a: 'No. Juba Fashion Hub delivers only inside Juba, South Sudan.',
      },
    ],
    related: [
      { to: '/collections/9pm', label: 'The 9 Collection' },
      { to: '/collections/hawas', label: 'Rasasi Hawas' },
      { to: '/collections/khamrah', label: 'Lattafa Khamrah' },
      { to: '/collections/signature-men', label: "Men's signatures" },
      { to: '/collections/signature-women', label: "Women's signatures" },
    ],
  },
  {
    slug: 'authentic-perfume-east-africa',
    title: 'Shopping for original perfume in East Africa',
    description:
      'Why authentic perfume is hard to judge in East African markets, what a sealed import actually proves, and how that differs from buying in Juba with cash on delivery.',
    date: '2026-12-16',
    place: 'East Africa',
    region: 'East Africa',
    sections: [
      {
        heading: 'The same bottles, very different sellers',
        paragraphs: [
          'Lattafa, Rasasi, Afnan and the older designer names are easy to find in East African cities. The bottle on the table is not. The same box art is sold in a sealed import, in a grey-market tray, and in a refill that was never made by the brand. Heat, long routes and high demand make all three look similar until you smell them a week later or compare the cap with a bottle you already trust.',
          'This shop is in Juba, South Sudan. The guide is for anyone in the region who is trying to tell those three apart. The riders only deliver inside Juba.',
        ],
      },
      {
        heading: 'What “original” can honestly mean',
        paragraphs: [
          'Original, on this site, means the bottle was filled and boxed by the brand, imported into the Juba Fashion Hub warehouse, and sold sealed. It does not mean a shop mixed a similar smell. It does not mean a tester with no cap was topped up. If the cellophane is already gone and the seller cannot explain where the carton came from, treat it as unknown, not as authentic.',
          'Batch codes help only if you already know what a real code looks like for that brand. A code printed in a different typeface from the rest of the box, or a sticker laid over another sticker, is a reason to walk away. The more reliable check in Juba is still the seller: a warehouse you can visit the question to, a phone number that is answered, and payment after you have seen the seal.',
        ],
      },
      {
        heading: 'Heat changes the buying decision',
        paragraphs: [
          'East African afternoons are hot. A heavy vanilla or a dense oud that feels elegant in an air-conditioned shop can feel thick once you are outside. Shoppers in Juba often keep those for evening and wear a fresher citrus or aromatic bottle during the day. That is a wearing choice, not a sign the bottle is fake.',
          'Storage is the other half. Perfume left in a closed car or a tin-roof shop in direct sun ages faster. A darkened warehouse is not a luxury detail. It is how a bottle still smells like the one the brand filled.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does Juba Fashion Hub ship across East Africa?',
        a: 'No. The warehouse and the riders are in Juba, South Sudan. Delivery is free inside Juba only.',
      },
      {
        q: 'Are market refills the same as a sealed import?',
        a: 'No. A refill or a rebottled juice is not the brand’s product, even when the smell is close. Original on this shop means a sealed bottle imported into the Juba warehouse.',
      },
      {
        q: 'Which houses does the shop carry?',
        a: 'The perfume shelves include Afnan, Rasasi and Lattafa, plus Calvin Klein. Skincare and wash include CeraVe, Medix 5.5, Nivea, Dove, Head & Shoulders and Pantene.',
      },
    ],
    related: [
      { to: '/blog/buy-authentic-perfume-in-juba', label: 'Buying in Juba' },
      { to: '/collections/badee-al-oud', label: "Bade'e Al Oud" },
      { to: '/collections/calvin-klein', label: 'Calvin Klein' },
      { to: '/collections/cerave', label: 'CeraVe skincare' },
    ],
  },
  {
    slug: 'perfume-for-juba-heat',
    title: 'Which perfumes hold up in Juba heat',
    description:
      'How to choose a perfume for hot days and warm nights in Juba: fresher bottles for the afternoon, heavier ones for evening, and what the shop actually stocks.',
    date: '2026-12-16',
    place: 'Juba, South Sudan',
    region: 'South Sudan',
    sections: [
      {
        heading: 'Heat makes every perfume louder',
        paragraphs: [
          'Skin is warmer in Juba than in the cities these formulas were often tested for. Anything sweet, woody or resinous projects more, and it can feel closer to the people around you. That is useful at night. At midday it is often too much, especially in a shared car or a small office.',
          'A simple split works for most people here. Wear something fresher from late morning through the hot afternoon. Save the dense gourmands and ouds for after sunset, when the air drops.',
        ],
      },
      {
        heading: 'Daytime bottles on this shop',
        paragraphs: [
          'Rasasi Hawas for Him and Hawas Ice are the fresh daytime bottles shoppers ask for when they want citrus, apple and a clean trail that still lasts. Afnan 9AM Dive sits in the same part of the day: bright, easier in heat than the night-time 9PM bottles.',
          'If you want something softer and floral rather than sharp citrus, the women’s signature shelf has lighter daytime options next to the heavier evening ones. Read the “best worn” line on the product page before you add it. Those lines are written for Juba weather, not for a European autumn.',
        ],
      },
      {
        heading: 'Evening bottles, and when to skip them',
        paragraphs: [
          'Lattafa Khamrah, Khamrah Qahwa and the Bade’e Al Oud bottles are built for night and cooler air. Dates, praline, saffron and oud do not disappear in an hour, which is why people buy them. They are a poor match for a walk across town at 1pm.',
          '9PM Rebel and 9PM Elixir are the loud evening Afnan bottles. Rebel opens fruity and dries woody-sweet. Elixir is darker and spicier. Neither is a gym scent. If you only own one bottle and your days are mostly outdoors, start with Hawas or 9AM Dive and add a night bottle later. Two bottles also pick up the shop’s discount: five dollars off each item when the order has two or more.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What should I wear to work in Juba?',
        a: 'A fresher bottle. Hawas for Him, Hawas Ice and 9AM Dive are the ones on this shop built for daytime heat. Keep Khamrah and the oud bottles for evening.',
      },
      {
        q: 'Does a strong perfume mean it is fake?',
        a: 'No. Heat makes real perfume stronger on skin. A fake is about the seal, the box and the seller, not about whether you can smell it across a room.',
      },
      {
        q: 'Is there a discount if I buy a day bottle and a night bottle?',
        a: 'Yes. Two or more items in one order take five US dollars off each item, applied at checkout.',
      },
    ],
    related: [
      { to: '/collections/hawas', label: 'Rasasi Hawas' },
      { to: '/collections/9pm', label: 'The 9 Collection' },
      { to: '/collections/khamrah', label: 'Lattafa Khamrah' },
      { to: '/collections/badee-al-oud', label: "Bade'e Al Oud" },
    ],
  },
];

export function guideBySlug(slug) {
  return GUIDES.find((guide) => guide.slug === slug) || null;
}

export function guidePlainText(guide) {
  const parts = [guide.description];
  for (const section of guide.sections) {
    parts.push(section.heading, ...section.paragraphs);
  }
  for (const faq of guide.faqs) {
    parts.push(faq.q, faq.a);
  }
  return parts.join('\n\n');
}
