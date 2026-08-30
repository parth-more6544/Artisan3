# 🪡 Kala Link (कला लिंक) — AI-Powered Indian Craft & Artisan Platform

> **Empowering India’s Craft, Connecting It With The World.**  
> Smart India Hackathon (SIH) Innovation Project • Indian Heritage × Modern AI × Digital Commerce

---

## 📌 Problem Statement
Many talented Indian artisans, weavers, and handicraft micro-entrepreneurs struggle to sell in modern digital markets because they:
- Cannot take professional studio photographs of their crafts
- Struggle to write competitive e-commerce descriptions and SEO tags
- Prefer regional spoken languages over typing in English
- Lack access to transparent market pricing data and demand benchmarks
- Depend heavily on physical exhibitions and middlemen who take massive cuts

---

## 🌟 The Solution: AI Virtual Business Manager for Artisans
**Kala Link** provides a voice-first, multilingual platform that acts as a digital business manager for artisans:

```
ARTISAN
  → 1. Capture Product (Workshop photo)
  → 2. AI Enhance Image (Studio background removal & lighting balance)
  → 3. Describe in Native Voice (Hindi, Marathi, Bengali, Tamil, etc.)
  → 4. AI Generate Multilingual Catalog & SEO
  → 5. Dynamic Market Pricing Assistant (Fair margin calculation)
  → 6. Publish & Connect with Retail & Bulk Buyers / RFQs
```

---

## 🎨 Visual Identity & Heritage Aesthetics
Faithfully designed around traditional Indian craftsmanship aesthetics:
- **Primary Heritage Gold (`#F7C03E`)**: Navigation bars, accents, and celebratory motifs
- **Deep Heritage Brown (`#433515`) & Dark Earth Brown (`#6F4217`)**: High-contrast typography
- **Terracotta (`#AF6427`)**: Primary action buttons and badges
- **Warm Sand (`#D09D5B`) & Cream (`#FAEED7`)**: Textured parchment backgrounds
- **Typography**: Editorial Serif (*Playfair Display*) for heritage storytelling paired with clean Sans (*Plus Jakarta Sans*) for digital interfaces

---

## 🚀 Key Modules & Capabilities

### 1. Artisan Experience (Highest Priority)
- **6-Step AI Product Creation Wizard**:
  1. *Photo Studio*: Upload or camera capture with interactive Before/After comparison slider.
  2. *Multilingual Voice-to-Catalog*: Web Speech API integration across 10 Indian languages.
  3. *AI Catalog Generation*: Extracts structured materials, techniques, dimensions, and generates bilingual English + Hindi descriptions.
  4. *Dynamic Pricing Assistant*: Analyzes raw materials, labour hours, and category market benchmarks to calculate fair profit margins.
  5. *Review & E-commerce Preview*: High-fidelity preview before going live.
  6. *Publish & Celebration*: Instant indexing to the marketplace.
- **Inventory & Shop Management**: Quick stock adjuster, price editor, draft/published status toggle.
- **Market Demand Intelligence**: Seasonal surge predictions (e.g. Diwali and wedding season forecasts).
- **Artisan Opportunity Center**: Review incoming bulk RFQs and submit custom order quotations.

### 2. Buyer Marketplace & Sourcing Hub
- **Direct Craft Guild Discovery**: Textiles & Handloom, Jaipur Blue Pottery, Golden Jute, Gorakhpur Terracotta, Madhubani Art, Channapatna Woodcraft.
- **Reverse Image Search**: Upload any craft reference photo to find visually similar authentic artisan products with match percentages (94%, 88%, etc.).
- **Custom Order Flow ("Make Something Like This")**: Request custom colorways, dimensions, or monogram initials.
- **Bulk RFQ Comparison Matrix**: Submit institutional procurement requirements and compare artisan bids side-by-side.

### 3. Admin Governance & AI Moderation Console
- **Platform Health Metrics**: Total verified artisans, active buyers, catalog inventory, and open disputes.
- **AI Listing Anomaly & Scam Detection**: Rule engine flagging price deviations (>300%), duplicate image hashes, and mislabeled machine products.
- **AI Dispute Summarizer**: Condenses buyer-artisan communication to facilitate quick escrow release.

---

## 🛠️ Technology Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS (Custom Heritage Color Tokens), Lucide Icons
- **AI Engine (Simulated/Pluggable)**:
  - Vision AI (Background Removal & Studio Normalization)
  - Web Speech Recognition (Multilingual Indian STT)
  - Catalog NLP & SEO Synthesis
  - Dynamic Pricing & Cost Model
  - Vector Similarity Reverse Image Search
  - Rule-Based Anomaly & Listing Moderation
- **Effects**: Canvas Confetti

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
```bash
# 1. Clone the repository
git clone https://github.com/parth-more6544/Artisan2.git
cd Artisan2

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔒 Security & Environment
- Sensitive credentials, API keys, and environment variables are excluded via `.gitignore` (`.env`, `.env.*`).
- See `.env.example` for environment variable templates.

---

## 📜 License
This project is developed for the Smart India Hackathon (SIH). Dedicated to the empowerment and digital self-reliance of Indian artisans.
