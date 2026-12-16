// Public fragrance facts for the product page.
//
// Ratings, vote counts, accords and note names are the published Fragrantica
// record for that bottle. The short summaries are ours. Review text is not
// copied here — the page links to Fragrantica for the full thread.

export interface FragranceFacts {
  ids: string[];
  /** Lowercase phrases. The longest phrase contained in the product name wins. */
  keys: string[];
  url: string;
  rating: number;
  votes: number;
  accords: string[];
  launched: string;
  summary: string;
  notesTop: string[];
  notesMiddle: string[];
  notesBase: string[];
}

export interface ResolvedFragrance {
  url: string;
  /** True when we have a specific Fragrantica perfume page, not a search. */
  exact: boolean;
  rating?: number;
  votes?: number;
  accords: string[];
  launched?: string;
  summary?: string;
  notesTop?: string[];
  notesMiddle?: string[];
  notesBase?: string[];
}

const FRAGRANCE_COLLECTIONS = new Set([
  'nine-collection',
  'hawas',
  'badee-al-oud',
  'khamrah',
  'signature-men',
  'signature-women',
  'calvin-klein',
  'designer',
]);

const FACTS: FragranceFacts[] = [
  {
    ids: ['9pm-elixir'],
    keys: ['9pm elixir', '9 pm elixir'],
    url: 'https://www.fragrantica.com/perfume/Afnan/9PM-Elixir-111894.html',
    rating: 4.22,
    votes: 2321,
    accords: ['Warm spicy', 'Vanilla', 'Aromatic', 'Fresh spicy', 'Leather', 'Lavender'],
    launched: '2025',
    summary:
      'The darker 9PM. Cardamom and nutmeg open it, leather and lavender sit in the middle, and vanilla with labdanum closes it. Less sugary than the original, and built for evening.',
    notesTop: ['Cardamom', 'Nutmeg', 'Elemi'],
    notesMiddle: ['Pimento', 'Leather', 'Lavender'],
    notesBase: ['Vanilla', 'Patchouli', 'Labdanum', 'Rock rose'],
  },
  {
    ids: ['9pm-rebel'],
    keys: ['9pm rebel', '9 pm rebel'],
    url: 'https://www.fragrantica.com/perfume/Afnan/9-PM-Rebel-99238.html',
    rating: 4.29,
    votes: 4358,
    accords: ['Fruity', 'Sweet', 'Woody', 'Tropical', 'Fresh', 'Caramel'],
    launched: '2024',
    summary:
      'Pineapple and green apple up front, then cedar, oakmoss and vanilla, drying down to caramel and dry woods. A loud night scent with a fruity opening and a woody-sweet trail.',
    notesTop: ['Pineapple', 'Granny Smith apple', 'Mandarin'],
    notesMiddle: ['Oakmoss', 'Cedarwood', 'Vanilla'],
    notesBase: ['Dry wood', 'Ambergris', 'Caramel', 'Musk'],
  },
  {
    ids: ['9am-dive'],
    keys: ['9am dive', '9 am dive'],
    url: 'https://www.fragrantica.com/perfume/Afnan/9am-Dive-78611.html',
    rating: 4.13,
    votes: 3973,
    accords: ['Fruity', 'Green', 'Woody', 'Citrus', 'Fresh spicy', 'Aromatic'],
    launched: '2022',
    summary:
      'The daytime bottle in the line. Lemon, mint and blackcurrant open it, apple and a thread of incense follow, and it settles on ginger, sandalwood and patchouli. Made for heat.',
    notesTop: ['Lemon', 'Mint', 'Black currant', 'Pink pepper'],
    notesMiddle: ['Apple', 'Cedar', 'Incense'],
    notesBase: ['Ginger', 'Sandalwood', 'Patchouli', 'Jasmine'],
  },
  {
    ids: ['9pm-normal'],
    keys: ['9pm black', '9pm classic', '9 pm black'],
    url: 'https://www.fragrantica.com/perfume/Afnan/9pm-65414.html',
    rating: 4.32,
    votes: 19549,
    accords: ['Vanilla', 'Amber', 'Warm spicy', 'Fruity', 'Cinnamon', 'Sweet'],
    launched: '2020',
    summary:
      'The original 9PM. Apple, cinnamon and lavender open into orange blossom, then a vanilla, tonka and amber trail. Sweet, spicy, and the one the rest of the line is compared with.',
    notesTop: ['Apple', 'Cinnamon', 'Wild lavender', 'Bergamot'],
    notesMiddle: ['Orange blossom', 'Lily-of-the-valley'],
    notesBase: ['Vanilla', 'Tonka bean', 'Amber', 'Patchouli'],
  },
  {
    ids: ['hawas-ice'],
    keys: ['hawas ice'],
    url: 'https://www.fragrantica.com/perfume/Rasasi/Hawas-Ice-89050.html',
    rating: 4.38,
    votes: 10098,
    accords: ['Fruity', 'Citrus', 'Sweet', 'Fresh', 'Aromatic', 'Musky'],
    launched: '2023',
    summary:
      'The sweeter, icier Hawas. Apple and lemon up front, plum and orange blossom in the heart, musk and driftwood underneath. People wear it when the original feels too aquatic.',
    notesTop: ['Apple', 'Italian lemon', 'Sicilian bergamot', 'Star anise'],
    notesMiddle: ['Plum', 'Orange blossom', 'Cardamom'],
    notesBase: ['Musk', 'Amber', 'Driftwood', 'Moss'],
  },
  {
    ids: ['hawas-for-him'],
    keys: ['hawas for him', 'hawas him'],
    url: 'https://www.fragrantica.com/perfume/Rasasi/Hawas-for-Him-46890.html',
    rating: 4.28,
    votes: 12020,
    accords: ['Fruity', 'Citrus', 'Aquatic', 'Fresh', 'Warm spicy', 'Sweet'],
    launched: '2015',
    summary:
      'Apple, bergamot and a pinch of cinnamon over a watery plum heart, with ambergris and musk in the base. The fresh Hawas people reach for in hot weather.',
    notesTop: ['Apple', 'Bergamot', 'Lemon', 'Cinnamon'],
    notesMiddle: ['Watery notes', 'Plum', 'Orange blossom', 'Cardamom'],
    notesBase: ['Ambergris', 'Musk', 'Patchouli', 'Driftwood'],
  },
  {
    ids: ['hawas-fire'],
    keys: ['hawas fire'],
    url: 'https://www.fragrantica.com/perfume/Rasasi/Hawas-Fire-101665.html',
    rating: 4.34,
    votes: 2599,
    accords: ['Amber', 'Aromatic', 'Mineral', 'Marine', 'Soft spicy', 'Salty'],
    launched: '2025',
    summary:
      'A sharper Hawas. Clary sage opens it, marine notes and jasmine sit in the middle, and amber with a mineral, salty base finishes it. Fresher than a heavy oud, deeper than the original.',
    notesTop: ['Clary sage'],
    notesMiddle: ['Marine notes', 'Egyptian jasmine'],
    notesBase: ['Amber', 'Mineral notes', 'Ambergris'],
  },
  {
    ids: ['hawas-pink'],
    keys: ['hawas pink'],
    url: 'https://www.fragrantica.com/perfume/Rasasi/Hawas-Pink-119907.html',
    rating: 4.16,
    votes: 160,
    accords: ['Sweet', 'White floral', 'Vanilla', 'Cinnamon', 'Powdery', 'Tuberose'],
    launched: '2025',
    summary:
      'The women’s Hawas, and a sweet one. Cinnamon and neroli open into marshmallow, tuberose and orange blossom, then cotton candy, vanilla and tonka. Evening and cooler air suit it.',
    notesTop: ['Cinnamon', 'Nutmeg', 'Neroli'],
    notesMiddle: ['Marshmallow', 'Tuberose', 'Orange blossom'],
    notesBase: ['Cotton candy', 'Vanilla', 'Tonka bean'],
  },
  {
    ids: ['khamrah', 'sig-khamrah'],
    keys: ['lattafa khamrah', 'khamrah'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Khamrah-75805.html',
    rating: 4.19,
    votes: 32490,
    accords: ['Sweet', 'Warm spicy', 'Vanilla', 'Amber', 'Cinnamon', 'Woody'],
    launched: '2022',
    summary:
      'Cinnamon and nutmeg into dates and praline, then vanilla, tonka, myrrh and amberwood. A thick, sweet evening scent, and one of the most discussed bottles on Fragrantica.',
    notesTop: ['Cinnamon', 'Nutmeg', 'Bergamot'],
    notesMiddle: ['Dates', 'Praline', 'Tuberose', 'Mahonial'],
    notesBase: ['Vanilla', 'Tonka bean', 'Amberwood', 'Myrrh', 'Benzoin', 'Akigalawood'],
  },
  {
    ids: ['oud-black', 'men-oud-black'],
    keys: ['oud for glory', 'oud black', "bade'e al oud black", 'bade e al oud black'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Bade-e-Al-Oud-Oud-for-Glory-64948.html',
    rating: 4.03,
    votes: 8890,
    accords: ['Oud', 'Warm spicy', 'Fresh spicy', 'Patchouli', 'Woody', 'Lavender'],
    launched: '2020',
    summary:
      'Saffron, nutmeg and lavender over agarwood and patchouli, with musk in the base. A dark woody oud, not a sweet gourmand, and a long wearer.',
    notesTop: ['Saffron', 'Nutmeg', 'Lavender'],
    notesMiddle: ['Agarwood (oud)', 'Patchouli'],
    notesBase: ['Agarwood (oud)', 'Patchouli', 'Musk'],
  },
  {
    ids: ['sig-yara-pink'],
    keys: ['lattafa yara'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Yara-76880.html',
    rating: 3.93,
    votes: 13119,
    accords: ['Sweet', 'Vanilla', 'Powdery', 'Tropical', 'Musky', 'Fruity'],
    launched: '2020',
    summary:
      'A soft, sweet vanilla. Orchid and tangerine open it, tropical fruit sits in the middle, and vanilla, musk and sandalwood finish it. Easy to wear, and very widely reviewed.',
    notesTop: ['Orchid', 'Heliotrope', 'Tangerine'],
    notesMiddle: ['Gourmand accord', 'Tropical fruits'],
    notesBase: ['Vanilla', 'Musk', 'Sandalwood'],
  },
  {
    ids: ['sig-nebras'],
    keys: ['nebras'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Nebras-78560.html',
    rating: 4.13,
    votes: 6514,
    accords: ['Vanilla', 'Sweet', 'Cacao', 'Warm spicy', 'Amber', 'Fruity'],
    launched: '2022',
    summary:
      'Red berries and mandarin into vanilla, cacao and rose, drying down to sugar, tonka and amber. A warm dessert-like scent that leans feminine and wears well after dark.',
    notesTop: ['Red berries', 'Mandarin orange'],
    notesMiddle: ['Vanilla', 'Cacao', 'Rose'],
    notesBase: ['Sugar', 'Tonka bean', 'Musk', 'Amber'],
  },
  {
    ids: ['khamrah-waha'],
    keys: ['lattafa khamrah waha', 'khamrah waha'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Khamrah-Waha-132409.html',
    rating: 3.84,
    votes: 1783,
    accords: ['Citrus', 'Fresh spicy', 'Vanilla', 'Aromatic', 'Powdery', 'Aquatic'],
    launched: '2026',
    summary:
      'The cool Khamrah. Bergamot, yuzu and ginger up front, cucumber, sage and sea salt in the heart, vanilla and tonka still in the base. Fresh enough for heat, with a little of the original sweetness underneath.',
    notesTop: ['Bergamot', 'Yuzu', 'Juniper', 'Ginger'],
    notesMiddle: ['Cucumber', 'Sea salt', 'Sage', 'Iris'],
    notesBase: ['Vanilla', 'Tonka bean', 'Musk', 'Akigalawood'],
  },
  {
    ids: ['men-afnan-supremacy'],
    keys: ['supremacy collector', 'afnan supremacy'],
    url: 'https://www.fragrantica.com/perfume/Afnan/Supremacy-Collector-s-Edition-Pour-Homme-98689.html',
    rating: 4.48,
    votes: 12291,
    accords: ['Fruity', 'Sweet', 'White floral', 'Citrus', 'Amber', 'Mossy'],
    launched: '2024',
    summary:
      'The newer men’s Supremacy. Pineapple, bergamot and apple open it, orange blossom and birch follow, and oakmoss with ambergris finishes it. A fresh fruity scent for the day.',
    notesTop: ['Pineapple', 'Bergamot', 'White flowers', 'Apple'],
    notesMiddle: ['Orange blossom', 'Birch', 'Amber'],
    notesBase: ['Oakmoss', 'Musk', 'Ambergris'],
  },
  {
    ids: ['sig-angham-second-song'],
    keys: ['angham second song', 'second song'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Angham-Second-Song-123646.html',
    rating: 4.1,
    votes: 1336,
    accords: ['Floral', 'Sweet', 'Vanilla', 'Fresh', 'Citrus', 'White floral'],
    launched: '2026',
    summary:
      'The softer Angham. Pear blossom and bergamot open it, peony, praline and orange blossom sit in the middle, and vanilla, tonka and musk close it. Lighter and more floral than the first song.',
    notesTop: ['Pear blossom', 'Bergamot'],
    notesMiddle: ['Peony', 'Praline', 'Orange blossom'],
    notesBase: ['Vanilla', 'Musk', 'Tonka', 'Ambroxan'],
  },
  {
    ids: ['sig-angham'],
    keys: ['lattafa angham', 'angham'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Angham-96768.html',
    rating: 4.43,
    votes: 6366,
    accords: ['Vanilla', 'Sweet', 'Lavender', 'Fresh spicy', 'Powdery', 'Amber'],
    launched: '2024',
    summary:
      'The original Angham. Ginger, mandarin and pink pepper open into lavender, praline and cacao, then vanilla, amber and musk. Sweet, with enough lavender to keep it from being only a dessert scent.',
    notesTop: ['Ginger', 'Mandarin', 'Pink pepper'],
    notesMiddle: ['Lavender', 'Praline', 'Cacao', 'Jasmine'],
    notesBase: ['Vanilla', 'Amber', 'Musk'],
  },
  {
    ids: ['sig-teriaq-intense'],
    keys: ['teriaq intense'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Teriaq-Intense-99586.html',
    rating: 4.37,
    votes: 5443,
    accords: ['Amber', 'Warm spicy', 'Fruity', 'Aromatic', 'Cinnamon', 'Vanilla'],
    launched: '2024',
    summary:
      'Saffron and bergamot up front, plum liqueur and cinnamon in the heart, amber, tonka and benzoin underneath. A rich evening scent, boozy and spicy.',
    notesTop: ['Saffron', 'Bergamot'],
    notesMiddle: ['Plum liqueur', 'Cinnamon'],
    notesBase: ['Amber', 'Tonka bean', 'Benzoin'],
  },
  {
    ids: ['sig-musamam-white-intense'],
    keys: ['musamam white'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Musamam-White-Intense-85087.html',
    rating: 4.18,
    votes: 2809,
    accords: ['Woody', 'Warm spicy', 'Coconut', 'Citrus', 'Sweet', 'Amber'],
    launched: '2023',
    summary:
      'Spice and citrus open it, coconut and ylang-ylang fill the heart, and sandalwood, musk and benzoin close it. Creamy and woody, sweet without being sugary.',
    notesTop: ['Spices', 'Bergamot', 'Orange'],
    notesMiddle: ['Coconut', 'Ylang-ylang', 'Ambroxan'],
    notesBase: ['Sandalwood', 'Musk', 'Benzoin'],
  },
  {
    ids: ['men-his-confession'],
    keys: ['his confession'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/His-Confession-96866.html',
    rating: 4.28,
    votes: 3195,
    accords: ['Amber', 'Vanilla', 'Warm spicy', 'Powdery', 'Iris', 'Woody'],
    launched: '2024',
    summary:
      'A men’s amber with powdery iris. Cinnamon, lavender and mandarin open it, iris and cypress follow, and vanilla, tonka, incense and cedar close it. Warm, and less sugary than it reads.',
    notesTop: ['Cinnamon', 'Lavender', 'Mandarin'],
    notesMiddle: ['Iris', 'Benzoin', 'Cypress'],
    notesBase: ['Vanilla', 'Tonka', 'Amber', 'Incense', 'Cedarwood', 'Patchouli'],
  },
  {
    ids: ['sig-her-confession'],
    keys: ['her confession'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Her-Confession-96864.html',
    rating: 3.9,
    votes: 3729,
    accords: ['Vanilla', 'White floral', 'Tuberose', 'Amber', 'Musky', 'Warm spicy'],
    launched: '2024',
    summary:
      'Cinnamon opens it, tuberose, jasmine and incense sit in the heart, and vanilla, musk and tonka finish it. A warm white floral with a spicy edge.',
    notesTop: ['Cinnamon'],
    notesMiddle: ['Tuberose', 'Jasmine', 'Incense'],
    notesBase: ['Vanilla', 'Musk', 'Tonka'],
  },
  {
    ids: ['ck-eternity-100ml'],
    keys: ['eternity for men', 'ck eternity'],
    url: 'https://www.fragrantica.com/perfume/Calvin-Klein/Eternity-For-Men-258.html',
    rating: 3.76,
    votes: 7004,
    accords: ['Aromatic', 'Citrus', 'Fresh spicy', 'Woody', 'Lavender', 'Herbal'],
    launched: '1990',
    summary:
      'A classic fougère. Lavender and citrus open it, herbs and jasmine fill the heart, and sandalwood, musk and vetiver close it. Clean and dressed, rather than sweet.',
    notesTop: ['Lavender', 'Lemon', 'Bergamot', 'Mandarin orange'],
    notesMiddle: ['Sage', 'Juniper', 'Basil', 'Geranium', 'Jasmine', 'Coriander'],
    notesBase: ['Sandalwood', 'Musk', 'Vetiver', 'Amber'],
  },
  {
    ids: ['designer-sauvage-edp'],
    keys: ['dior sauvage', 'sauvage eau de parfum', 'sauvage'],
    url: 'https://www.fragrantica.com/perfume/Dior/Sauvage-Eau-de-Parfum-48100.html',
    rating: 4.21,
    votes: 15526,
    accords: ['Fresh spicy', 'Citrus', 'Amber', 'Lavender', 'Musky', 'Aromatic'],
    launched: '2018',
    summary:
      'Bergamot opens the Eau de Parfum, Sichuan pepper and lavender fill the heart, and ambroxan with vanilla closes it. Fresher and louder than a typical office scent.',
    notesTop: ['Bergamot'],
    notesMiddle: ['Sichuan Pepper', 'Lavender', 'Star Anise', 'Nutmeg'],
    notesBase: ['Ambroxan', 'Vanilla'],
  },
  {
    ids: ['designer-jadore-edp'],
    keys: ['j adore', 'jadore'],
    url: 'https://www.fragrantica.com/perfume/Dior/J-adore-210.html',
    rating: 3.79,
    votes: 30380,
    accords: ['White floral', 'Floral', 'Fruity', 'Sweet', 'Fresh', 'Citrus'],
    launched: '1999',
    summary:
      'Pear and citrus open it, jasmine, tuberose and rose sit in the heart, and musk, vanilla and cedar finish it. A bright white floral.',
    notesTop: ['Pear', 'Melon', 'Magnolia', 'Peach', 'Mandarin', 'Bergamot'],
    notesMiddle: ['Jasmine', 'Lily of the Valley', 'Tuberose', 'Freesia', 'Rose', 'Orchid'],
    notesBase: ['Musk', 'Vanilla', 'Cedar', 'Blackberry'],
  },
  {
    ids: ['designer-fahrenheit-edp'],
    keys: ['fahrenheit'],
    url: 'https://www.fragrantica.com/perfume/Dior/Fahrenheit-228.html',
    rating: 3.98,
    votes: 23727,
    accords: ['Aromatic', 'Leather', 'Woody', 'Fresh spicy', 'Warm spicy', 'Violet'],
    launched: '1988',
    summary:
      'Lavender, bergamot and nutmeg open the classic Fahrenheit, violet leaf and honeysuckle follow, and leather, tonka and amber close it. Sharp and woody.',
    notesTop: ['Lavender', 'Bergamot', 'Mandarin', 'Nutmeg', 'Hawthorn'],
    notesMiddle: ['Violet Leaf', 'Honeysuckle', 'Carnation', 'Jasmine'],
    notesBase: ['Leather', 'Tonka Bean', 'Amber', 'Vetiver', 'Patchouli'],
  },
  {
    ids: ['designer-bleu-chanel-edp'],
    keys: ['bleu de chanel'],
    url: 'https://www.fragrantica.com/perfume/Chanel/Bleu-de-Chanel-Eau-de-Parfum-25967.html',
    rating: 4.42,
    votes: 24238,
    accords: ['Woody', 'Citrus', 'Aromatic', 'Fresh spicy', 'Amber', 'Incense'],
    launched: '2014',
    summary:
      'Grapefruit, lemon and mint open the Eau de Parfum, ginger and jasmine sit in the heart, and incense, cedar and sandalwood close it.',
    notesTop: ['Grapefruit', 'Lemon', 'Mint', 'Bergamot', 'Pink Pepper'],
    notesMiddle: ['Ginger', 'Jasmine', 'Nutmeg', 'Melon'],
    notesBase: ['Incense', 'Amber', 'Cedar', 'Sandalwood', 'Patchouli', 'Labdanum'],
  },
  {
    ids: ['designer-aventus-edp'],
    keys: ['creed aventus', 'aventus'],
    url: 'https://www.fragrantica.com/perfume/Creed/Aventus-9828.html',
    rating: 4.31,
    votes: 29512,
    accords: ['Fruity', 'Woody', 'Citrus', 'Smoky', 'Fresh spicy', 'Musky'],
    launched: '2010',
    summary:
      'Bergamot, blackcurrant and apple open it, pineapple and jasmine follow, and birch, musk and oakmoss close it. Fruity with a smoky trail.',
    notesTop: ['Bergamot', 'Blackcurrant', 'Apple', 'Lemon', 'Pink Pepper'],
    notesMiddle: ['Pineapple', 'Patchouli', 'Jasmine'],
    notesBase: ['Birch', 'Musk', 'Oakmoss', 'Cedarwood', 'Ambroxan'],
  },
  {
    ids: ['designer-hugo-man'],
    keys: ['hugo man'],
    url: 'https://www.fragrantica.com/perfume/Hugo-Boss/Hugo-Man-64606.html',
    rating: 3.89,
    votes: 2324,
    accords: ['Woody', 'Aromatic', 'Conifer', 'Fresh spicy', 'Lavender', 'Fresh'],
    launched: '2021',
    summary:
      'Green apple opens the 2021 Hugo Man, lavender sits in the middle, and pine, woods and fir balsam close it.',
    notesTop: ['Green Apple'],
    notesMiddle: ['Lavender'],
    notesBase: ['Pine', 'Woody Notes', 'Balsam Fir'],
  },
  {
    ids: ['sig-afeef'],
    keys: ['lattafa afeef', 'afeef'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Afeef-100126.html',
    rating: 3.93,
    votes: 838,
    accords: ['White floral', 'Sweet', 'Woody', 'Citrus', 'Fruity', 'Tuberose'],
    launched: '2024',
    summary:
      'Peach and bergamot open it, orange blossom, tuberose and jasmine fill the heart, and amber, praline and sandalwood close it. A sweet white floral.',
    notesTop: ['Peach', 'Pink Pepper', 'Bergamot'],
    notesMiddle: ['Orange Blossom', 'Tuberose', 'Jasmine'],
    notesBase: ['Amber', 'Praline', 'Sandalwood', 'Patchouli'],
  },
  {
    ids: ['men-raed-luxe'],
    keys: ['ra ed luxe', 'lattafa ra ed luxe', 'raed luxe'],
    url: 'https://www.fragrantica.com/perfume/Lattafa-Perfumes/Ra-ed-Luxe-65392.html',
    rating: 4.06,
    votes: 675,
    accords: ['Aromatic', 'Fruity', 'Woody', 'Sweet', 'Fresh', 'Aquatic'],
    launched: '2019',
    summary:
      'Pineapple, watermelon and juniper open it, lavender and sage sit in the heart, and amber, musk and sandalwood close it. A fresh fruity daytime scent.',
    notesTop: ['Juniper', 'Watermelon', 'Pineapple', 'Jasmine', 'Pink Pepper'],
    notesMiddle: ['Lavender', 'Sage', 'Cinnamon', 'Herbal Notes'],
    notesBase: ['Amber', 'Musk', 'Sandalwood', 'Vanilla', 'Vetiver', 'Tonka Bean'],
  },
];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function isBundle(id: string, name: string): boolean {
  const n = normalize(name);
  return (
    id.startsWith('bundle')
    || id.startsWith('ck-bundle')
    || n.includes(' duo')
    || n.includes('collection')
    || n.includes(' discovery set')
  );
}

function searchUrl(name: string): string {
  return `https://www.fragrantica.com/search/?query=${encodeURIComponent(name)}`;
}

// Flankers whose names contain a parent we do have a page for. A longer phrase
// here beats the parent, so Qahwa does not inherit Khamrah's score and notes.
const FLANKER_KEYS = [
  'lattafa khamrah qahwa',
  'khamrah qahwa',
  'lattafa khamrah dukhan',
  'khamrah dukhan',
  'lattafa yara candy',
  'yara candy',
  'lattafa yara moi',
  'yara moi',
  'lattafa yara tous',
  'yara tous',
  'asad black',
  'asad bourbon',
  'asad zanzibar',
  '9pm pour femme',
  '9 pm pour femme',
];

function matchFacts(id: string, name: string): FragranceFacts | undefined {
  const normalized = normalize(name);
  let flankerLength = 0;
  for (const key of FLANKER_KEYS) {
    if (normalized.includes(key) && key.length > flankerLength) flankerLength = key.length;
  }

  const byId = FACTS.find((facts) => facts.ids.includes(id));
  if (byId && flankerLength === 0) return byId;

  let best: FragranceFacts | undefined;
  let bestLength = 0;
  for (const facts of FACTS) {
    for (const key of facts.keys) {
      if (normalized.includes(key) && key.length > bestLength) {
        best = facts;
        bestLength = key.length;
      }
    }
  }

  if (flankerLength > bestLength) return undefined;
  return best;
}

export function resolveFragranceInfo(product: {
  id: string;
  name: string;
  collectionSlug: string;
}): ResolvedFragrance | null {
  if (isBundle(product.id, product.name)) return null;

  const facts = matchFacts(product.id, product.name);
  if (facts) {
    return {
      url: facts.url,
      exact: true,
      rating: facts.rating,
      votes: facts.votes,
      accords: facts.accords,
      launched: facts.launched,
      summary: facts.summary,
      notesTop: facts.notesTop,
      notesMiddle: facts.notesMiddle,
      notesBase: facts.notesBase,
    };
  }

  if (!FRAGRANCE_COLLECTIONS.has(product.collectionSlug)) return null;

  return {
    url: searchUrl(product.name),
    exact: false,
    accords: [],
  };
}
