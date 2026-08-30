import { Product, ModerationAlert } from '../types';
import { CATEGORY_BENCHMARKS } from '../data/marketPricingData';

export const scanProductListingForAnomalies = (product: Product): ModerationAlert[] => {
  const alerts: ModerationAlert[] = [];
  const benchmark = CATEGORY_BENCHMARKS[product.category];

  if (benchmark) {
    // 1. Price Anomaly Rule: Price exceeds 300% of benchmark maximum
    if (product.price > benchmark.maxPrice * 2.5) {
      alerts.push({
        id: `alert-price-${Date.now()}`,
        productId: product.id,
        productTitle: product.title,
        artisanName: product.artisanName,
        artisanId: product.artisanId,
        type: 'price_anomaly',
        severity: 'high',
        message: `Listing price ₹${product.price.toLocaleString('en-IN')} is significantly above category maximum benchmark (₹${benchmark.maxPrice.toLocaleString('en-IN')}).`,
        detectedValue: `₹${product.price.toLocaleString('en-IN')}`,
        expectedValue: `₹${benchmark.minPrice} – ₹${benchmark.maxPrice}`,
        status: 'flagged',
        createdAt: new Date().toISOString().split('T')[0]
      });
    }

    // 2. Suspicious Low Price Rule: Price below raw cost * 0.9
    if (product.price < product.costBreakdown.rawMaterial * 0.8) {
      alerts.push({
        id: `alert-low-price-${Date.now()}`,
        productId: product.id,
        productTitle: product.title,
        artisanName: product.artisanName,
        artisanId: product.artisanId,
        type: 'price_anomaly',
        severity: 'medium',
        message: 'Product price appears to be below declared raw material cost.',
        detectedValue: `₹${product.price}`,
        expectedValue: `At least ₹${product.costBreakdown.rawMaterial}`,
        status: 'flagged',
        createdAt: new Date().toISOString().split('T')[0]
      });
    }
  }

  return alerts;
};
