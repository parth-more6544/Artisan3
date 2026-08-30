export interface CategoryPricingBenchmark {
  category: string;
  subCategory: string;
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  typicalMargin: number; // e.g. 0.35 (35%)
  demandLevel: 'High' | 'Moderate' | 'Surging';
  demandTrend: 'up' | 'stable' | 'down';
  festiveDemandSeason: string;
  keyMaterials: string[];
  sampleAdvice: string;
}

export const CATEGORY_BENCHMARKS: Record<string, CategoryPricingBenchmark> = {
  'Pottery & Ceramics': {
    category: 'Pottery & Ceramics',
    subCategory: 'Jaipur Blue Pottery / Khurja Stoneware',
    minPrice: 650,
    maxPrice: 1850,
    avgPrice: 1250,
    typicalMargin: 0.40,
    demandLevel: 'High',
    demandTrend: 'up',
    festiveDemandSeason: 'Diwali & Wedding Season (Sep - Feb)',
    keyMaterials: ['Quartz Powder', 'Cobalt Oxide', 'Glass Powder', 'Fullers Earth'],
    sampleAdvice: 'Hand-painted glazed decorative vases command premium prices in export and interior design sectors.'
  },
  'Jute & Natural Fibres': {
    category: 'Jute & Natural Fibres',
    subCategory: 'Eco-Friendly Totes & Home Baskets',
    minPrice: 350,
    maxPrice: 950,
    avgPrice: 650,
    typicalMargin: 0.35,
    demandLevel: 'Surging',
    demandTrend: 'up',
    festiveDemandSeason: 'Year-Round with corporate gift peaks in Oct - Dec',
    keyMaterials: ['Golden Jute', 'Cotton Lining', 'Braided Yarn', 'Vegetable Dyes'],
    sampleAdvice: 'Corporate bulk buyers look for screen-printed logos and strong box-stitched handles.'
  },
  'Textiles & Handloom': {
    category: 'Textiles & Handloom',
    subCategory: 'Banarasi / Chanderi / Kanjivaram Weaves',
    minPrice: 3500,
    maxPrice: 18000,
    avgPrice: 8500,
    typicalMargin: 0.45,
    demandLevel: 'Surging',
    demandTrend: 'up',
    festiveDemandSeason: 'Autumn Festivals (Navratri, Diwali) & Winter Weddings',
    keyMaterials: ['Mulberry Silk', 'Tested Zari', 'Cotton Katan', 'Natural Mordants'],
    sampleAdvice: 'Silk Mark and GI Tag certifications allow a 25-30% price premium over unbranded silk.'
  },
  'Terracotta & Clay Craft': {
    category: 'Terracotta & Clay Craft',
    subCategory: 'Porous Clay Decor, Cookware & Lamps',
    minPrice: 300,
    maxPrice: 1200,
    avgPrice: 750,
    typicalMargin: 0.38,
    demandLevel: 'High',
    demandTrend: 'up',
    festiveDemandSeason: 'Diwali, Dussehra, Summer Water Cooling Products',
    keyMaterials: ['Alluvial River Clay', 'Natural Ochre', 'Wood Kiln Fuel'],
    sampleAdvice: 'Perforated jaali table lamps and terracotta cookware have strong organic living appeal.'
  },
  'Folk Paintings & Art': {
    category: 'Folk Paintings & Art',
    subCategory: 'Madhubani / Pattachitra / Warli Murals',
    minPrice: 1200,
    maxPrice: 6500,
    avgPrice: 2800,
    typicalMargin: 0.50,
    demandLevel: 'Moderate',
    demandTrend: 'up',
    festiveDemandSeason: 'Diwali Home Decor & Art Exhibitions',
    keyMaterials: ['Handmade Rice Paper', 'Cotton Canvas', 'Natural Botanical Inks'],
    sampleAdvice: 'Storytelling regarding mythological or nature symbolism significantly increases buyer emotional value.'
  },
  'Wood & Bamboo Craft': {
    category: 'Wood & Bamboo Craft',
    subCategory: 'Channapatna Wooden Toys / Cane Furniture',
    minPrice: 400,
    maxPrice: 1800,
    avgPrice: 900,
    typicalMargin: 0.35,
    demandLevel: 'High',
    demandTrend: 'stable',
    festiveDemandSeason: 'Children Day, Gifting & Return Favors',
    keyMaterials: ['Hale Wood', 'Natural Vegetable Lacquer', 'Seasoned Teak'],
    sampleAdvice: 'Non-toxic, plastic-free organic toy certification attracts modern eco-conscious parents.'
  }
};
