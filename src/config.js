// Edit this file to change company details, services, packages and chatbot answers.

export const COMPANY = {
  name: "Crowned Skin LLC",
  short: "Crowned Skin LLC",
  tagline: "E-commerce marketplace services",
  domain: "crownedskinllc.online",
  email: "info@crownedskinllc.online",
  phone: "+1 (659) 229-0420",
  address: "1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110",
  state: "New Mexico",
  founder: "Mubashir Iqbal",
  formed: "November 10, 2026",
  fileNumber: "3324394",
  entity: "Single-member limited liability company",
};

export const MARKETS = [
  { key: "tiktok", name: "TikTok Shop", color: "#FFC92B",
    blurb: "Shop setup, product listings, affiliate creator outreach and LIVE/video selling support.",
    items: ["Seller Center setup & verification", "Listing creation & optimization", "Affiliate & creator campaigns", "GMV Max & shop ads"] },
  { key: "amazon", name: "Amazon", color: "#F2F4F1",
    blurb: "Seller Central management, from account health to PPC and FBA shipments.",
    items: ["Account setup & reinstatement help", "Listing SEO & A+ content", "Sponsored Products PPC", "FBA shipment planning"] },
  { key: "walmart", name: "Walmart", color: "#F2F4F1",
    blurb: "Walmart Marketplace onboarding, catalogue setup and Walmart Connect ads.",
    items: ["Marketplace application support", "Catalogue upload & mapping", "Walmart Connect ads", "WFS fulfilment setup"] },
  { key: "ebay", name: "eBay", color: "#F2F4F1",
    blurb: "Store setup, bulk listing and promoted listings that keep your sell-through high.",
    items: ["eBay Store setup & branding", "Bulk listing & templates", "Promoted Listings", "Feedback & order management"] },
];

export const STEPS = [
  ["Free audit", "We review your products, accounts and goals, and tell you which marketplace to start with."],
  ["Setup", "We open or fix your seller accounts, connect payments and get your store verified."],
  ["Launch", "We build optimized listings, set up ads and line up creators where it makes sense."],
  ["Grow", "Weekly reporting, ad tuning and inventory planning, so sales keep moving."],
];

export const PACKAGES = [
  { name: "Starter", price: "$299", period: "one-time", note: "One marketplace",
    features: ["Account setup & verification", "Up to 15 listings", "Store policies & branding", "2 weeks of support"] },
  { name: "Growth", price: "$599", period: "/ month", note: "Most chosen", featured: true,
    features: ["Full management of 1 marketplace", "Unlimited listing updates", "Ads management", "Weekly report & call"] },
  { name: "Multi-channel", price: "$1,199", period: "/ month", note: "Up to 4 marketplaces",
    features: ["TikTok Shop, Amazon, Walmart & eBay", "Inventory sync across channels", "Ads on every channel", "Dedicated account manager"] },
];

export const FAQ = [
  ["Do you guarantee account approval?", "No one can honestly guarantee approval. We prepare your documents and store so the application meets each marketplace's requirements, which gives you the best chance."],
  ["Which countries do you work with?", "We mainly work with US marketplaces and sellers who have a US LLC. Ask us about other regions."],
  ["Do I need my own products?", "Yes. We set up and manage your store; you supply products that you have the right to sell, or we help you find a supplier."],
  ["How do I pay?", "Packages are billed by invoice. Monthly plans can be cancelled with 30 days' notice."],
];

// Simple keyword chatbot. Add or edit entries here.
export const BOT = [
  { k: ["pricing", "price", "plan", "cost", "package", "fee", "charges", "kitne"], a: "Our packages are Starter at $299 one-time, Growth at $599/month and Multi-channel at $1,199/month. See the Pricing section for details." },
  { k: ["tiktok"], a: "For TikTok Shop we handle Seller Center setup, listings, affiliate creator campaigns and shop ads." },
  { k: ["amazon", "fba", "ppc"], a: "For Amazon we cover Seller Central setup, listing SEO, A+ content, PPC and FBA shipment planning." },
  { k: ["walmart", "wfs"], a: "For Walmart we help with the Marketplace application, catalogue upload, Walmart Connect ads and WFS." },
  { k: ["ebay"], a: "For eBay we set up your store, bulk-list products, run Promoted Listings and manage orders." },
  { k: ["approve", "approval", "guarantee"], a: "We can't guarantee approval, but we prepare everything each marketplace asks for so your application has the best chance." },
  { k: ["contact", "email", "call", "talk", "whatsapp"], a: `You can use the contact form on this page or email info@crownedskinllc.online.` },
  { k: ["time", "how long", "days"], a: "Most setups take 5–10 business days, depending on marketplace verification times." },
  { k: ["hi", "hello", "salam", "hey"], a: "Hi! Ask me about our services, pricing or how setup works." },
];
