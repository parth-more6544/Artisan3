import { SupportedLanguage } from '../types';

export interface GeneratedCatalog {
  title: string;
  titleHindi: string;
  titleRegional?: string;
  shortDesc: string;
  shortDescHindi: string;
  detailedDesc: string;
  detailedDescHindi: string;
  category: string;
  material: string;
  technique: string;
  dimensions: string;
  color: string;
  region: string;
  craftStory: string;
  keywords: string[];
  seoTags: string[];
  confidenceScores: {
    category: number;
    material: number;
    technique: number;
    overall: number;
  };
}

export const generateCatalogFromVoiceAndImage = async (
  voiceTranscript: string,
  language: SupportedLanguage,
  artisanName: string = 'Artisan',
  artisanLocation: string = 'Rajasthan, India'
): Promise<GeneratedCatalog> => {
  // Simulate AI Multimodal fusion processing
  await new Promise((resolve) => setTimeout(resolve, 1600));

  const text = voiceTranscript.toLowerCase();

  // Intelligent category inference
  let category = 'Jute & Natural Fibres';
  let material = '100% Natural Golden Jute & Organic Cotton';
  let technique = 'Handloom Braiding & Box Stitching';
  let title = 'Handcrafted Natural Jute Everyday Eco Tote';
  let titleHindi = 'हस्तनिर्मित प्राकृतिक जूट पर्यावरण-अनुकूल बैग';
  let color = 'Natural Golden Sand & Earth Terracotta';
  let dimensions = '15 x 14 x 4 inches';
  let shortDesc = 'Handwoven durable natural jute tote bag with reinforced handles and cotton interior lining.';
  let shortDescHindi = 'मजबूत कॉटन हैंडल और अस्तर के साथ हाथ से बुना गया टिकाऊ प्राकृतिक जूट बैग।';
  let detailedDesc = `Expertly handcrafted by master artisan ${artisanName} in ${artisanLocation}. This eco-friendly product blends ancestral Indian handloom techniques with contemporary utility, offering high load-bearing strength and zero-plastic sustainability.`;
  let detailedDescHindi = `${artisanLocation} के कुशल कारीगर ${artisanName} द्वारा निर्मित। यह पर्यावरण-अनुकूल उत्पाद पारंपरिक भारतीय हथकरघा तकनीकों और आधुनिक उपयोगिता का सुंदर संगम है।`;
  let craftStory = `Each piece is crafted by ${artisanName} using locally sourced raw materials and natural dyes, sustaining generations-old regional craft heritage while providing dignified rural livelihoods.`;

  if (text.includes('पॉटरी') || text.includes('pottery') || text.includes('फूलदान') || text.includes('vase') || text.includes('blue')) {
    category = 'Pottery & Ceramics';
    material = 'Quartz Powder, Glass Powder, Natural Katira Gum, Cobalt Glaze';
    technique = 'Hand-Turned Egyptian Non-Clay Kiln Glaze';
    title = 'Hand-Painted Blue Pottery Heritage Ceramic Vase';
    titleHindi = 'हाथ से चित्रित ब्लू पॉटरी हेरिटेज फूलदान';
    color = 'Cobalt Royal Blue & Persian Turquoise';
    dimensions = '11 x 5 x 5 inches';
    shortDesc = 'GI-tagged authentic Jaipur Blue Pottery floral vase hand-painted with cobalt blue minerals.';
    shortDescHindi = 'कोबाल्ट नीले खनिज रंगों से रंगा हुआ प्रामाणिक जीआई-टैग ब्लू पॉटरी फूलदान।';
  } else if (text.includes('सिल्क') || text.includes('silk') || text.includes('साड़ी') || text.includes('saree') || text.includes('dupatta') || text.includes('पैठणी') || text.includes('बनारसी')) {
    category = 'Textiles & Handloom';
    material = '100% Pure Mulberry Silk & Electroplated Gold Zari';
    technique = 'Traditional Kadhwa Handloom Weaving';
    title = 'Handwoven Pure Katan Silk Zari Border Stole';
    titleHindi = 'हाथ से बुना शुद्ध कातान सिल्क ज़री बॉर्डर स्टोल';
    color = 'Crimson Red & Antique Gold Zari';
    dimensions = '2.5 meters length x 36 inches width';
    shortDesc = 'Heirloom quality pure silk handloom stole with hand-engraved golden zari motifs.';
    shortDescHindi = 'हाथ से गढ़े गए सुनहरी ज़री रूपांकनों से सुसज्जित शुद्ध रेशमी हथकरघा स्टोल।';
  } else if (text.includes('टेराकोटा') || text.includes('clay') || text.includes('मिट्टी') || text.includes('lamp') || text.includes('दीया')) {
    category = 'Terracotta & Clay Craft';
    material = 'Natural Alluvial River Clay & Brass Electrical Fittings';
    technique = 'Wheel Throwing & Perforated Jaali Piercing';
    title = 'Hand-Carved Earthen Terracotta Ambient Table Lamp';
    titleHindi = 'हाथ से तराशा गया मिट्टी का टेराकोटा टेबल लैंप';
    color = 'Natural Earthen Terracotta Red-Brown';
    dimensions = '9.5 x 6 x 6 inches';
    shortDesc = 'Porous natural river-clay table lamp casting starlight ambient shadows.';
    shortDescHindi = 'प्राकृतिक नदी की चिकनी मिट्टी से बना खूबसूरत जालीदार टेबल लैंप।';
  } else if (text.includes('मधुबनी') || text.includes('painting') || text.includes('चित्र') || text.includes('art')) {
    category = 'Folk Paintings & Art';
    material = 'Handmade Rice Paper & Botanical Natural Inks';
    technique = 'Mithila Twig & Fine Nib Freehand Penwork';
    title = 'Original Madhubani Folk Painting on Handmade Canvas';
    titleHindi = 'हस्तनिर्मित कैनवास पर मूल मधुबनी लोक कला पेंटिंग';
    color = 'Natural Ochre, Indigo, Madder Red & Leaf Green';
    dimensions = '20 x 14 inches';
    shortDesc = 'Authentic GI-registered Mithila folk art painted using natural plant dyes and fine nibs.';
    shortDescHindi = 'प्राकृतिक वनस्पति रंगों और बारीक निब से बनाई गई प्रामाणिक मिथिला लोक कला पेंटिंग।';
  } else if (text.includes('लकड़ी') || text.includes('toy') || text.includes('wood') || text.includes('खिलौना')) {
    category = 'Wood & Bamboo Craft';
    material = 'Wrightia Tinctoria (Hale Wood), Natural Resin Lacquer';
    technique = 'Hand Lathe Turning & Non-Toxic Vegetable Lacquer Buff';
    title = 'Eco-Friendly Channapatna Organic Lacquer Wooden Toy';
    titleHindi = 'पर्यावरण-अनुकूल चन्नापट्टना प्राकृतिक लाख लकड़ी का खिलौना';
    color = 'Vibrant Multicolor (Turmeric Yellow, Vermillion, Indigo)';
    dimensions = '8 x 4 x 4 inches';
    shortDesc = '100% non-toxic child-safe wooden toy colored with natural organic dyes.';
    shortDescHindi = 'प्राकृतिक रंगों से रंगा हुआ 100% सुरक्षित और टिकाऊ लकड़ी का खिलौना।';
  }

  const keywords = [
    category,
    material.split(',')[0],
    'Handmade in India',
    'Artisan Craft',
    'Sustainable Living',
    'Authentic Heritage'
  ];

  const seoTags = [
    `Buy ${title} Online India`,
    `Authentic Handmade ${category} Direct From Artisan`,
    `Traditional ${artisanLocation} Craftsmanship`
  ];

  return {
    title,
    titleHindi,
    titleRegional: language !== 'en' && language !== 'hi' ? title : undefined,
    shortDesc,
    shortDescHindi,
    detailedDesc,
    detailedDescHindi,
    category,
    material,
    technique,
    dimensions,
    color,
    region: artisanLocation,
    craftStory,
    keywords,
    seoTags,
    confidenceScores: {
      category: 98,
      material: 95,
      technique: 96,
      overall: 97
    }
  };
};
