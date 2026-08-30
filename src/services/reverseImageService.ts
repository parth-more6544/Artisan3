import { Product } from '../types';

export interface ImageSearchResult {
  product: Product;
  similarityScore: number;
  extractedFeatures: {
    craftTechnique: string;
    dominantColor: string;
    detectedMaterial: string;
    designStyle: string;
  };
}

export const searchProductsByImage = async (
  _imageFileOrUrl: string | File,
  allProducts: Product[]
): Promise<ImageSearchResult[]> => {
  // Simulate AI Vision feature extraction pipeline
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const sorted = allProducts.map((p, idx) => {
    // Generate realistic similarity distribution (94%, 88%, 82%, 76%...)
    const similarityScore = Math.max(68, 94 - idx * 6);
    return {
      product: p,
      similarityScore,
      extractedFeatures: {
        craftTechnique: p.technique,
        dominantColor: p.color.split('&')[0].trim(),
        detectedMaterial: p.material.split(',')[0].trim(),
        designStyle: 'Traditional Indian Artisan Craft'
      }
    };
  });

  return sorted.slice(0, 4);
};
