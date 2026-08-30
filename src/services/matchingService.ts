import { ArtisanProfile, Product } from '../types';

export interface MatchResult {
  artisan: ArtisanProfile;
  matchedProducts: Product[];
  matchScore: number;
  matchReasons: string[];
  capacityFit: string;
}

export const matchArtisansForBuyerRequirement = (
  requirement: {
    category: string;
    quantity: number;
    budgetPerUnit: number;
    locationPreference?: string;
  },
  artisans: ArtisanProfile[],
  products: Product[]
): MatchResult[] => {
  return artisans
    .map((artisan) => {
      let score = 50;
      const reasons: string[] = [];

      // Category match
      const artisanCategory = artisan.craftCategory.toLowerCase();
      const reqCategory = requirement.category.toLowerCase();

      if (artisanCategory.includes(reqCategory) || reqCategory.includes(artisanCategory)) {
        score += 30;
        reasons.push(`Master specialist in ${artisan.craftCategory}`);
      }

      // Verified status
      if (artisan.isVerified) {
        score += 10;
        reasons.push('Verified GI Guild Master Artisan');
      }

      // Location match
      if (
        requirement.locationPreference &&
        artisan.state.toLowerCase().includes(requirement.locationPreference.toLowerCase())
      ) {
        score += 8;
        reasons.push(`Located in preferred craft region: ${artisan.state}`);
      }

      // Rating bonus
      if (artisan.rating >= 4.8) {
        score += 5;
        reasons.push(`Top rated (${artisan.rating}★) with ${artisan.totalSales}+ completed orders`);
      }

      const matchedProducts = products.filter((p) => p.artisanId === artisan.id);

      return {
        artisan,
        matchedProducts,
        matchScore: Math.min(score, 98),
        matchReasons: reasons,
        capacityFit: `Monthly capacity: ${artisan.monthlyCapacity}`
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
};
