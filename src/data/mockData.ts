import type { Product, Post, Category, Condition } from '../types';

const img = (seed: string) => `https://picsum.photos/seed/${seed}/600/600`;

export const CATEGORIES: Category[] = [
  'Coins',
  'Stamps',
  'Vintage Toys',
  'Comics',
  'Watches',
  'Trading Cards',
  'Vinyl Records',
  'Militaria',
];

export const CONDITIONS: Condition[] = ['Mint', 'Near Mint', 'Good', 'Fair', 'Poor'];

const sellers = [
  { name: 'Arun Prakash', location: 'Bengaluru, IN' },
  { name: 'Meera Nair', location: 'Kochi, IN' },
  { name: 'Daniel Osei', location: 'Accra, GH' },
  { name: 'Yuki Tanaka', location: 'Osaka, JP' },
  { name: 'Sofia Marín', location: 'Mexico City, MX' },
  { name: 'Liam O\u2019Connor', location: 'Dublin, IE' },
  { name: 'Priya Menon', location: 'Chennai, IN' },
  { name: 'Chen Wei', location: 'Singapore, SG' },
];

const productTemplates: Array<[string, Category, string]> = [
  ['1947 Independence Commemorative Coin', 'Coins', 'A silver-toned commemorative coin struck for the 1947 anniversary, light toning on the reverse.'],
  ['Penny Black Reproduction Stamp Sheet', 'Stamps', 'Museum-quality reproduction sheet, unused, stored flat since acquisition.'],
  ['1978 Tin Wind-Up Robot', 'Vintage Toys', 'Working key-wind mechanism, original box has shelf wear.'],
  ['Amazing Fantasy #15 Facsimile', 'Comics', 'High-grade facsimile edition, bagged and boarded since purchase.'],
  ['Seiko 5 Automatic 1974', 'Watches', 'Runs within +/-15s/day, original bracelet with light stretch.'],
  ['1995 Holographic Base Set Card', 'Trading Cards', 'Corners sharp, minor surface scratch visible under light.'],
  ['Original Pressing Jazz LP', 'Vinyl Records', 'Vinyl plays clean with light surface noise on side B.'],
  ['WWII Field Compass', 'Militaria', 'Functional compass, housing shows honest service wear.'],
  ['Victorian Era Silver Shilling', 'Coins', 'Well-struck example with clear portrait detail.'],
  ['Colonial Air Mail Stamp Block', 'Stamps', 'Block of four, gum intact, light hinge remnant.'],
  ['Die-Cast Model Car 1:18', 'Vintage Toys', 'All original parts, wheels roll freely, box included.'],
  ['Detective Comics Anniversary Print', 'Comics', 'Limited print run, numbered on the reverse.'],
  ['Omega Seamaster 1968', 'Watches', 'Recently serviced, case shows polish from prior service.'],
  ['Rookie Season Card Lot (5)', 'Trading Cards', 'Lot of five cards from the same rookie season.'],
  ['Live Concert Double LP', 'Vinyl Records', 'Gatefold sleeve, inner sleeves replaced with archival ones.'],
  ['Brass Trench Lighter Replica', 'Militaria', 'Faithful replica, non-functional as a lighter, display only.'],
  ['Ancient Roman Bronze Coin', 'Coins', 'Attributed to a 3rd century mint, desert patina.'],
  ['First Day Cover Set', 'Stamps', 'Set of six first day covers from the same release year.'],
  ['Porcelain Collector Doll', 'Vintage Toys', 'Hand-painted face, original outfit, small chip on left shoe.'],
  ['Graphic Novel First Edition', 'Comics', 'First edition first printing, spine tight, no creasing.'],
  ['Rolex Precision Manual Wind', 'Watches', 'Manual wind movement, recently pressure tested.'],
  ['Complete Trading Card Binder', 'Trading Cards', 'Full 90-card set organized by release order.'],
  ['Soundtrack Picture Disc', 'Vinyl Records', 'Picture disc pressing, light edge wear on jacket.'],
  ['Vintage Canteen with Cover', 'Militaria', 'Original canvas cover, canteen free of dents.'],
];

export const PRODUCTS: Product[] = productTemplates.map(([title, category, description], i) => {
  const seller = sellers[i % sellers.length];
  const hasImage = i % 9 !== 4; // a couple of products intentionally missing an image
  return {
    id: `p${i + 1}`,
    title,
    image: hasImage ? img(`product-${i + 1}`) : null,
    category,
    condition: CONDITIONS[i % CONDITIONS.length],
    price: Math.round((15 + (i * 37.5) % 480) * 100) / 100,
    sellerName: seller.name,
    sellerAvatar: img(`seller-${i % sellers.length}`),
    location: seller.location,
    description,
    listedAt: new Date(Date.now() - i * 1000 * 60 * 60 * 27).toISOString(),
  };
});

const captionTemplates = [
  'Finally completed this set after two years of hunting estate sales.',
  'Found this tucked away in a flea market box, could not believe the condition.',
  'Restoration progress on this piece \u2014 more updates soon.',
  'A friend passed this down from their grandfather\u2019s collection.',
  'Picked this up at a local swap meet this weekend.',
  'Comparing two editions side by side, the difference is subtle but real.',
  'This one has been on my wishlist for three years, finally mine.',
  'Cataloguing the whole shelf today, this piece stood out.',
  'Cleaned and rehoused this properly, feels like a new piece.',
  'Some honest wear but full of character.',
  'Display case upgrade finished, everything finally has a home.',
  'Question for the community: does this look original or a later reissue?',
  'Swapped a duplicate for this one at the weekend meet, happy with the trade.',
  'Six months of searching for this exact variant, worth the wait.',
  'Unboxing a recent purchase, packaging held up well in transit.',
  'Side-by-side of before and after a gentle clean.',
  'This piece has a small flaw but the story behind it makes up for it.',
  'Rare variant spotted at a small-town shop, grabbed it immediately.',
];

export const POSTS: Post[] = captionTemplates.map((caption, i) => {
  const seller = sellers[(i + 3) % sellers.length];
  const hasImage = i % 7 !== 3;
  return {
    id: `post${i + 1}`,
    user: {
      name: seller.name,
      handle: '@' + seller.name.toLowerCase().replace(/[^a-z]/g, ''),
      avatar: img(`seller-${(i + 3) % sellers.length}`),
    },
    image: hasImage ? img(`post-${i + 1}`) : null,
    caption,
    category: CATEGORIES[i % CATEGORIES.length],
    likeCount: (i * 13) % 240,
    commentCount: (i * 3) % 40,
    postedAt: new Date(Date.now() - i * 1000 * 60 * 60 * 9).toISOString(),
  };
});
