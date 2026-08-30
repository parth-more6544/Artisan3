import { BulkRfq, CustomOrderRequest, ComplaintRecord, ModerationAlert } from '../types';

export const SAMPLE_BULK_RFQS: BulkRfq[] = [
  {
    id: 'rfq-101',
    buyerName: 'Ananya Deshmukh',
    buyerOrganization: 'EcoLife Retail Living Pvt Ltd',
    buyerLocation: 'Pune, Maharashtra',
    buyerPhone: '+91 98220 11223',
    productName: 'Eco-Friendly Braided Jute Conference Tote Bags',
    category: 'Jute & Natural Fibres',
    quantity: 500,
    targetUnitPrice: 300,
    totalBudget: 150000,
    deliveryLocation: 'Viman Nagar, Pune, Maharashtra - 411014',
    requiredDate: '2026-10-25',
    specifications: '500 units of custom braided golden jute tote bags with corporate logo screen print on one side. Pure cotton dual handles, inside zip pocket, minimum 8kg load capacity. Biodegradable packaging required.',
    referenceImage: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600',
    status: 'quotes_received',
    quotes: [
      {
        id: 'q-101-1',
        artisanId: 'art-002',
        artisanName: 'Sunita Devi Murmu',
        artisanLocation: 'Murshidabad, West Bengal',
        artisanRating: 4.8,
        unitPrice: 285,
        totalAmount: 142500,
        deliveryDays: 14,
        weeklyCapacity: 300,
        message: 'Namaste. We have 35 women artisans ready. We can deliver high quality golden jute with custom screen-printed logo and cotton webbed handles within 14 days.',
        createdAt: '2024-03-02'
      },
      {
        id: 'q-101-2',
        artisanId: 'art-004',
        artisanName: 'Rameshwar Kumhar',
        artisanLocation: 'Gorakhpur, Uttar Pradesh',
        artisanRating: 4.7,
        unitPrice: 295,
        totalAmount: 147500,
        deliveryDays: 18,
        weeklyCapacity: 200,
        message: 'Can produce with natural cotton lining and double reinforced box stitching.',
        createdAt: '2024-03-03'
      }
    ],
    createdAt: '2024-03-01'
  },
  {
    id: 'rfq-102',
    buyerName: 'Vikramaditya Singhania',
    buyerOrganization: 'Heritage Haveli Boutique Resorts',
    buyerLocation: 'Udaipur, Rajasthan',
    buyerPhone: '+91 99290 88776',
    productName: 'Handcrafted Blue Pottery Ceramic Bathroom Amenity Sets',
    category: 'Pottery & Ceramics',
    quantity: 120,
    targetUnitPrice: 950,
    totalBudget: 114000,
    deliveryLocation: 'Lake Pichola Road, Udaipur, Rajasthan',
    requiredDate: '2026-11-10',
    specifications: 'Set of 4 pieces (Soap Dispenser, Toothbrush Holder, Soap Dish, Cotton Jar) in traditional turquoise Jaipur blue pottery with royal Mughal floral motifs. Moisture-resistant brass pump.',
    referenceImage: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=600',
    status: 'open',
    quotes: [
      {
        id: 'q-102-1',
        artisanId: 'art-001',
        artisanName: 'Ramprasad Sharma',
        artisanLocation: 'Jaipur, Rajasthan',
        artisanRating: 4.9,
        unitPrice: 890,
        totalAmount: 106800,
        deliveryDays: 20,
        weeklyCapacity: 50,
        message: 'We specialize in hotel heritage collections. Each piece will be custom glazed with anti-chip finish and high-durability brass pump dispenser.',
        createdAt: '2024-03-04'
      }
    ],
    createdAt: '2024-03-03'
  }
];

export const SAMPLE_CUSTOM_ORDERS: CustomOrderRequest[] = [
  {
    id: 'cust-201',
    buyerName: 'Pooja Kashyap',
    buyerEmail: 'pooja.kashyap@gmail.com',
    buyerPhone: '+91 97110 33445',
    productTitle: 'Custom Bridal Banarasi Dupatta with Family Crest Monogram',
    craftCategory: 'Textiles & Handloom',
    referenceImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600',
    customizationNotes: 'Need deep crimson red pure katan silk with personalized initials ("A & P") handwoven in antique gold zari on both pallu ends for a wedding ceremony.',
    targetBudget: 12000,
    quantity: 1,
    deadline: '2026-10-15',
    location: 'New Delhi',
    status: 'quotes_received',
    quotes: [
      {
        id: 'cq-201-1',
        artisanId: 'art-003',
        artisanName: 'Mohammad Shahid Ansari',
        artisanLocation: 'Varanasi, Uttar Pradesh',
        unitPrice: 10800,
        totalPrice: 10800,
        estimatedDays: 16,
        message: 'Namaste Pooja ji. We can hand-draft the graph for your initials and weave them into the Kadhwa border with pure zari. We will share draft graph photos before setting the loom.',
        createdAt: '2024-03-02'
      }
    ],
    createdAt: '2024-03-01'
  },
  {
    id: 'cust-202',
    buyerName: 'Dr. Rohan Mehra',
    buyerEmail: 'rohan.mehra@aiims.edu',
    buyerPhone: '+91 98100 55667',
    productTitle: 'Large Terracotta Wall Mural for Clinic Reception',
    craftCategory: 'Terracotta & Clay Craft',
    referenceImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600',
    customizationNotes: 'Looking for a 4ft x 3ft multi-tile terracotta relief mural depicting the healing Tree of Life and traditional Ayurvedic herbal plants.',
    targetBudget: 18000,
    quantity: 1,
    deadline: '2026-11-01',
    location: 'Chandigarh',
    status: 'pending',
    quotes: [],
    createdAt: '2024-03-05'
  }
];

export const SAMPLE_MODERATION_ALERTS: ModerationAlert[] = [
  {
    id: 'mod-01',
    productId: 'prod-mock-99',
    productTitle: 'Plain Machine Printed Jute Bag labeled as Handloom',
    artisanName: 'Unknown Trader Export',
    artisanId: 'art-unverified-44',
    type: 'category_mismatch',
    severity: 'high',
    message: 'AI Scan detected industrial powerloom weave pattern on a listing tagged as 100% Handloom GI craft.',
    detectedValue: 'Machine Screenprint & Synthetic Poly-Jute Blend',
    expectedValue: 'GI Certified Handloom Golden Jute',
    status: 'flagged',
    createdAt: '2024-03-04'
  },
  {
    id: 'mod-02',
    productId: 'prod-mock-88',
    productTitle: 'Standard Clay Mug with Price ₹4,999',
    artisanName: 'Village Pottery Co-op',
    artisanId: 'art-004',
    type: 'price_anomaly',
    severity: 'medium',
    message: 'Listing price is 420% above category average for unglazed terracotta drinkware.',
    detectedValue: '₹4,999 / unit',
    expectedValue: '₹250 – ₹600 / unit',
    status: 'flagged',
    createdAt: '2024-03-05'
  },
  {
    id: 'mod-03',
    productId: 'prod-mock-77',
    productTitle: 'Banarasi Saree Duplicate Image',
    artisanName: 'Surat Silk Resellers',
    artisanId: 'art-unverified-12',
    type: 'duplicate_image',
    severity: 'high',
    message: 'Identical product photograph detected across 4 different seller accounts within 48 hours.',
    detectedValue: 'Hash match #a8f9c1 with Master Weaver Shahid Ansari listing',
    expectedValue: 'Unique authentic workshop photo',
    status: 'flagged',
    createdAt: '2024-03-05'
  }
];

export const SAMPLE_COMPLAINTS: ComplaintRecord[] = [
  {
    id: 'cmp-01',
    orderId: 'ORD-98231',
    buyerName: 'Meera Krishnan',
    artisanName: 'Ramprasad Sharma',
    productTitle: 'Hand-Painted Jaipur Blue Pottery Floral Vase',
    orderAmount: 1299,
    complaintText: 'I received the vase yesterday, but the cobalt blue color appears significantly darker than the studio reference image shown on the portal.',
    artisanResponse: 'Namaste Meera ji. In traditional wood kilns, natural cobalt mineral glaze deepens naturally with heat. We are glad to offer an exchange or provide a lighter turquoise batch from our latest firing.',
    paymentStatus: 'Escrowed',
    aiSummary: 'Dispute regarding minor color hue variance caused by natural artisan wood-kiln mineral reaction. Artisan offered complimentary replacement batch.',
    status: 'under_review',
    createdAt: '2024-03-04'
  }
];
