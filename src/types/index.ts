export type UserRole = 'artisan' | 'buyer' | 'admin' | 'guest';

export type SupportedLanguage = 
  | 'en' // English
  | 'hi' // Hindi
  | 'mr' // Marathi
  | 'gu' // Gujarati
  | 'bn' // Bengali
  | 'ta' // Tamil
  | 'te' // Telugu
  | 'kn' // Kannada
  | 'ml' // Malayalam
  | 'pa'; // Punjabi

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
}

export interface ArtisanProfile {
  id: string;
  name: string;
  nameHindi?: string;
  phone: string;
  email: string;
  avatar: string;
  craft: string;
  craftCategory: string;
  experienceYears: number;
  location: string;
  state: string;
  skills: string[];
  languages: string[];
  monthlyCapacity: string;
  certifications: string[];
  craftStory: string;
  awards?: string[];
  isVerified: boolean;
  rating: number;
  totalSales: number;
  activeListingsCount: number;
  joinedDate: string;
}

export type ProductStatus = 'published' | 'draft' | 'low_stock' | 'out_of_stock';

export interface Product {
  id: string;
  title: string;
  titleHindi: string;
  titleRegional?: string;
  shortDesc: string;
  detailedDesc: string;
  detailedDescHindi?: string;
  craftStory: string;
  category: string;
  material: string;
  technique: string;
  dimensions: string;
  color: string;
  region: string;
  originalImage: string;
  enhancedImage: string;
  costBreakdown: {
    rawMaterial: number;
    labour: number;
    timeHours: number;
    miscCost: number;
    baseCost: number;
  };
  marketBenchmark: {
    min: number;
    max: number;
    average: number;
    recommended: number;
    explanation: string;
  };
  price: number;
  stockQuantity: number;
  status: ProductStatus;
  artisanId: string;
  artisanName: string;
  artisanLocation: string;
  keywords: string[];
  seoTags: string[];
  confidenceScore: number;
  views: number;
  saves: number;
  ordersCount: number;
  createdAt: string;
  isFlagged?: boolean;
  flagReason?: string;
}

export interface CustomQuote {
  id: string;
  artisanId: string;
  artisanName: string;
  artisanLocation: string;
  unitPrice: number;
  totalPrice: number;
  estimatedDays: number;
  message: string;
  createdAt: string;
}

export interface CustomOrderRequest {
  id: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  productTitle: string;
  craftCategory: string;
  referenceImage: string;
  customizationNotes: string;
  targetBudget: number;
  quantity: number;
  deadline: string;
  location: string;
  status: 'pending' | 'quotes_received' | 'accepted' | 'in_production' | 'completed' | 'rejected';
  quotes: CustomQuote[];
  createdAt: string;
}

export interface RfqQuote {
  id: string;
  artisanId: string;
  artisanName: string;
  artisanLocation: string;
  artisanRating: number;
  unitPrice: number;
  totalAmount: number;
  deliveryDays: number;
  weeklyCapacity: number;
  message: string;
  createdAt: string;
}

export interface BulkRfq {
  id: string;
  buyerName: string;
  buyerOrganization?: string;
  buyerLocation: string;
  buyerPhone: string;
  productName: string;
  category: string;
  quantity: number;
  targetUnitPrice: number;
  totalBudget: number;
  deliveryLocation: string;
  requiredDate: string;
  specifications: string;
  referenceImage?: string;
  status: 'open' | 'quotes_received' | 'awarded' | 'closed';
  quotes: RfqQuote[];
  createdAt: string;
}

export interface BuyerInquiry {
  id: string;
  productId: string;
  productTitle: string;
  artisanId: string;
  artisanName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  message: string;
  status: 'new' | 'replied' | 'converted';
  createdAt: string;
}

export interface ModerationAlert {
  id: string;
  productId: string;
  productTitle: string;
  artisanName: string;
  artisanId: string;
  type: 'price_anomaly' | 'duplicate_image' | 'category_mismatch' | 'suspicious_bulk';
  severity: 'low' | 'medium' | 'high';
  message: string;
  detectedValue: string;
  expectedValue: string;
  status: 'flagged' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface ComplaintRecord {
  id: string;
  orderId: string;
  buyerName: string;
  artisanName: string;
  productTitle: string;
  orderAmount: number;
  complaintText: string;
  artisanResponse: string;
  paymentStatus: 'Escrowed' | 'Released' | 'Refunded';
  aiSummary: string;
  status: 'open' | 'under_review' | 'resolved' | 'refunded';
  createdAt: string;
}
