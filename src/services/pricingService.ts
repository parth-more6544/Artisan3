import { CATEGORY_BENCHMARKS } from '../data/marketPricingData';

export interface PricingAnalysisResult {
  baseCost: number;
  rawMaterial: number;
  labour: number;
  timeHours: number;
  miscCost: number;
  marketMin: number;
  marketMax: number;
  marketAvg: number;
  recommendedPrice: number;
  estimatedProfit: number;
  profitMarginPercent: number;
  explanation: string;
  demandFactor: string;
}

export const calculateDynamicPrice = (
  rawMaterial: number,
  labour: number,
  timeHours: number,
  miscCost: number,
  category: string,
  quantity: number = 1
): PricingAnalysisResult => {
  const baseCost = Math.round(Number(rawMaterial) + Number(labour) + Number(miscCost));
  
  const benchmark = CATEGORY_BENCHMARKS[category] || CATEGORY_BENCHMARKS['Jute & Natural Fibres'];

  // Base margin calculation (35% to 45% standard artisan markup)
  const targetMargin = benchmark.typicalMargin || 0.40;
  
  // Calculate recommended price covering base cost + fair artisan profit margin
  let calculatedPrice = Math.round(baseCost / (1 - targetMargin));

  // Align recommended price within fair market bounds while respecting artisan high skill
  if (calculatedPrice < benchmark.minPrice * 0.85) {
    calculatedPrice = Math.round((baseCost + benchmark.minPrice) / 2);
  }
  
  // Add psychological Indian pricing ending in 49 or 99
  const roundToCharm = (price: number) => {
    const rem = price % 100;
    if (rem < 40) return price - rem + 49;
    return price - rem + 99;
  };

  const recommendedPrice = roundToCharm(Math.max(calculatedPrice, baseCost * 1.35));
  const estimatedProfit = recommendedPrice - baseCost;
  const profitMarginPercent = Math.round((estimatedProfit / recommendedPrice) * 100);

  return {
    baseCost,
    rawMaterial,
    labour,
    timeHours,
    miscCost,
    marketMin: benchmark.minPrice,
    marketMax: benchmark.maxPrice,
    marketAvg: benchmark.avgPrice,
    recommendedPrice,
    estimatedProfit,
    profitMarginPercent,
    explanation: `Similar handcrafted ${benchmark.subCategory} currently retail between ₹${benchmark.minPrice.toLocaleString('en-IN')} and ₹${benchmark.maxPrice.toLocaleString('en-IN')}. This price yields a fair ${profitMarginPercent}% artisan margin.`,
    demandFactor: `${benchmark.demandLevel} Demand (${benchmark.festiveDemandSeason})`
  };
};
