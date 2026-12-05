const STORE_CONFIG = {
  brandName: "CAMPUS CARE EXPRESS",
  location: "UCC Campus",
  currency: "GH₵",
  deliveryFee: 10,
  whatsappNumber: "233504311928",
  imageFolder: "",
  assets: {
    banner1: "banner-1.jpg",
    banner2: "banner-2.jpg",
    banner3: "banner-3.jpg",
    logo: "logo.png",
    favicon: "icon.png",
    adminIcon: "admin-icon.png"
  }
};

const BANNERS = [
  {
    id: "banner-1",
    image: "banner-1.jpg",
    badge: "UCC CAMPUS EXPRESS • 20–40 MIN",
    title: "Fast & Discreet Delivery Across UCC Campus",
    subtitle: "Flat GH₵ 10.00 delivery to halls, hostels & campus spots.",
    cta: "Shop Essentials"
  },
  {
    id: "banner-2",
    image: "banner-2.jpg",
    badge: "100% PLAIN PACKAGING",
    title: "Unmarked Bags & Complete Privacy Guaranteed",
    subtitle: "Ordered quietly and delivered straight to your pickup point.",
    cta: "Browse Catalog"
  },
  {
    id: "banner-3",
    image: "banner-3.jpg",
    badge: "INSTANT WHATSAPP ORDERING",
    title: "Intimate Wellness, Lubricants & Bundles",
    subtitle: "Pick your items, choose Text or Call, and order in seconds.",
    cta: "Explore Bundles"
  }
];

const CATEGORIES = [
  "All Items",
  "Condoms",
  "Lubricants & Gels",
  "Contraceptives",
  "Pregnancy Tests",
  "Delay Sprays & Vitality",
  "Intimate Care & Bundles"
];

const PRODUCTS = [
  { id: "kiss-condoms-pack-of-3", name: "kiss-condoms-pack-of-3", category: "Condoms", price: 15, image: "kiss-condoms-pack-of-3.jpg" },
  { id: "kiss-strawberry-flavoured-condoms-pack-of-3", name: "kiss-strawberry-flavoured-condoms-pack-of-3", category: "Condoms", price: 18, image: "kiss-strawberry-flavoured-condoms-pack-of-3.jpg" },
  { id: "kiss-flavoured-studded-condoms-pack-of-3", name: "kiss-flavoured-studded-condoms-pack-of-3", category: "Condoms", price: 20, image: "kiss-flavoured-studded-condoms-pack-of-3.jpg" },
  { id: "fiesta-classic-condoms-pack-of-3", name: "fiesta-classic-condoms-pack-of-3", category: "Condoms", price: 18, image: "fiesta-classic-condoms-pack-of-3.jpg" },
  { id: "fiesta-party-pack-12-condoms", name: "fiesta-party-pack-12-condoms", category: "Condoms", price: 55, image: "fiesta-party-pack-12-condoms.jpg" },
  { id: "ebony-condoms-pack-of-3", name: "ebony-condoms-pack-of-3", category: "Condoms", price: 16, image: "ebony-condoms-pack-of-3.jpg" },
  { id: "durex-extra-safe-condoms-pack-of-3-and-12", name: "durex-extra-safe-condoms-pack-of-3-and-12", category: "Condoms", price: 35, image: "durex-extra-safe-condoms-pack-of-3-and-12.jpg" },
  { id: "durex-thin-feel-condoms", name: "durex-thin-feel-condoms", category: "Condoms", price: 32, image: "durex-thin-feel-condoms.jpg" },
  { id: "durex-pleasure-max-condoms", name: "durex-pleasure-max-condoms", category: "Condoms", price: 35, image: "durex-pleasure-max-condoms.jpg" },
  { id: "durex-performax-intense-pack-of-3", name: "durex-performax-intense-pack-of-3", category: "Condoms", price: 38, image: "durex-performax-intense-pack-of-3.jpg" },
  { id: "rough-rider-condoms", name: "rough-rider-condoms", category: "Condoms", price: 22, image: "rough-rider-condoms.jpg" },
  { id: "contempo-condoms", name: "contempo-condoms", category: "Condoms", price: 20, image: "contempo-condoms.jpg" },
  { id: "gold-circle-condoms-pack-of-3", name: "gold-circle-condoms-pack-of-3", category: "Condoms", price: 15, image: "gold-circle-condoms-pack-of-3.jpg" },
  { id: "be-safe-condoms-pack-of-3", name: "be-safe-condoms-pack-of-3", category: "Condoms", price: 15, image: "be-safe-condoms-pack-of-3.jpg" },
  { id: "durex-invisible-ultra-thin-condoms", name: "durex-invisible-ultra-thin-condoms", category: "Condoms", price: 36, image: "durex-invisible-ultra-thin-condoms.jpg" },

  { id: "postinor-2-emergency-contraceptive", name: "postinor-2-emergency-contraceptive", category: "Contraceptives", price: 45, image: "postinor-2-emergency-contraceptive.jpg" },
  { id: "lydia-postpil", name: "lydia-postpil", category: "Contraceptives", price: 30, image: "lydia-postpil.jpg" },
  { id: "levon-2", name: "levon-2", category: "Contraceptives", price: 32, image: "levon-2.jpg" },
  { id: "lydia-daily-oral-contraceptive-pill", name: "lydia-daily-oral-contraceptive-pill", category: "Contraceptives", price: 28, image: "lydia-daily-oral-contraceptive-pill.jpg" },

  { id: "one-step-rapid-home-pregnancy-test-strip-or-cassette", name: "one-step-rapid-home-pregnancy-test-strip-or-cassette", category: "Pregnancy Tests", price: 20, image: "one-step-rapid-home-pregnancy-test-strip-or-cassette.jpg" },
  { id: "one-step-midstream-pregnancy-test-kit", name: "one-step-midstream-pregnancy-test-kit", category: "Pregnancy Tests", price: 25, image: "one-step-midstream-pregnancy-test-kit.jpg" },
  { id: "clearblue-pregnancy-test-kit", name: "clearblue-pregnancy-test-kit", category: "Pregnancy Tests", price: 65, image: "clearblue-pregnancy-test-kit.jpg" },

  { id: "fiesta-gel-40ml", name: "fiesta-gel-40ml", category: "Lubricants & Gels", price: 35, image: "fiesta-gel-40ml.jpg" },
  { id: "de-lubricant-50ml", name: "de-lubricant-50ml", category: "Lubricants & Gels", price: 35, image: "de-lubricant-50ml.jpg" },
  { id: "k-y-jelly-water-based-lubricant-50g", name: "k-y-jelly-water-based-lubricant-50g", category: "Lubricants & Gels", price: 55, image: "k-y-jelly-water-based-lubricant-50g.jpg" },
  { id: "k-y-knect-lubricant", name: "k-y-knect-lubricant", category: "Lubricants & Gels", price: 60, image: "k-y-knect-lubricant.jpg" },
  { id: "durex-play-strawberry-lube-50ml", name: "durex-play-strawberry-lube-50ml", category: "Lubricants & Gels", price: 65, image: "durex-play-strawberry-lube-50ml.jpg" },
  { id: "durex-play-gel-50ml", name: "durex-play-gel-50ml", category: "Lubricants & Gels", price: 60, image: "durex-play-gel-50ml.jpg" },
  { id: "durex-2-in-1-massage-gel-200ml", name: "durex-2-in-1-massage-gel-200ml", category: "Lubricants & Gels", price: 110, image: "durex-2-in-1-massage-gel-200ml.jpg" },
  { id: "durex-play-warming-lubricant-50ml", name: "durex-play-warming-lubricant-50ml", category: "Lubricants & Gels", price: 68, image: "durex-play-warming-lubricant-50ml.jpg" },
  { id: "durex-play-tingling-lubricant-50ml", name: "durex-play-tingling-lubricant-50ml", category: "Lubricants & Gels", price: 68, image: "durex-play-tingling-lubricant-50ml.jpg" },
  { id: "fiesta-strawberry-lubricant-gel-50ml", name: "fiesta-strawberry-lubricant-gel-50ml", category: "Lubricants & Gels", price: 42, image: "fiesta-strawberry-lubricant-gel-50ml.jpg" },
  { id: "k-y-warming-liquid-lubricant", name: "k-y-warming-liquid-lubricant", category: "Lubricants & Gels", price: 65, image: "k-y-warming-liquid-lubricant.jpg" },
  { id: "pocket-sized-lube-sachets-pack-of-6", name: "pocket-sized-lube-sachets-pack-of-6", category: "Lubricants & Gels", price: 30, image: "pocket-sized-lube-sachets-pack-of-6.jpg" },

  { id: "herbal-vitality-and-stamina-capsules-pack-of-2", name: "herbal-vitality-and-stamina-capsules-pack-of-2", category: "Delay Sprays & Vitality", price: 50, image: "herbal-vitality-and-stamina-capsules-pack-of-2.jpg" },
  { id: "long-lasting-delay-spray-15ml", name: "long-lasting-delay-spray-15ml", category: "Delay Sprays & Vitality", price: 55, image: "long-lasting-delay-spray-15ml.jpg" },
  { id: "delay-sprays-and-performance-stamina-packs", name: "delay-sprays-and-performance-stamina-packs", category: "Delay Sprays & Vitality", price: 85, image: "delay-sprays-and-performance-stamina-packs.jpg" },
  { id: "redsun-herbal-vitality-capsules", name: "redsun-herbal-vitality-capsules", category: "Delay Sprays & Vitality", price: 55, image: "redsun-herbal-vitality-capsules.jpg" },
  { id: "dragon-delay-spray-15ml", name: "dragon-delay-spray-15ml", category: "Delay Sprays & Vitality", price: 60, image: "dragon-deley-spray-12ml.jpg" },
  { id: "super-dragon-6000-delay-spray", name: "super-dragon-6000-delay-spray", category: "Delay Sprays & Vitality", price: 75, image: "super-dragon-6000-delay-spray.jpg" },
  { id: "stud-100-desensitizing-spray", name: "stud-100-desensitizing-spray", category: "Delay Sprays & Vitality", price: 95, image: "stud-100-desensitizing-spray.jpg" },

  { id: "gentle-ph-balanced-intimate-wash-150ml", name: "gentle-ph-balanced-intimate-wash-150ml", category: "Intimate Care & Bundles", price: 65, image: "gentle-ph-balanced-intimate-wash-150ml.jpg" },
  { id: "gentle-intimate-wash-and-wipes", name: "gentle-intimate-wash-and-wipes", category: "Intimate Care & Bundles", price: 80, image: "gentle-intimate-wash-and-wipes.jpg" },
  { id: "weekend-essentials-condom-and-lube-bundle", name: "weekend-essentials-condom-and-lube-bundle", category: "Intimate Care & Bundles", price: 90, image: "weekend-essentials-condom-and-lube-bundle.jpg" },
  { id: "discreet-pocket-fresh-breath-mints-and-wipes-kit", name: "discreet-pocket-fresh-breath-mints-and-wipes-kit", category: "Intimate Care & Bundles", price: 35, image: "discreet-pocket-fresh-breath-mints-and-wipes-kit.jpg" }
];
