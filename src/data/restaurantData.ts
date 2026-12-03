export const RESTAURANT_INFO = {
  name: 'Cafe Pride',
  category: 'Fusion Restaurant',
  rating: '4.7',
  reviewCount: 114,
  priceRange: '₹600–₹800 per person',
  address:
    'The Plutus, Opp. Ashka Hospital, Above Pantaloons and Croma, Sargasan, Gandhinagar, Gujarat 382419, India.',
  shortLocation: 'The Plutus, Sargasan, Gandhinagar',
  phoneDisplay: '090332 46071',
  phoneHref: 'tel:+919033246071',
  whatsappHref:
    'https://wa.me/919033246071?text=Hello%20Cafe%20Pride%2C%20I%20would%20like%20to%20inquire%20about%20dining%20and%20table%20availability.',
  closingTime: '11:00 PM',
  highlight: 'Rooftop Seating',
  googleProfileUrl: 'https://share.google/fzbG1OWtA9kCdrXea',
  mapsUrl: 'https://maps.app.goo.gl/YbrxoQoBniWsaock9',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=The%20Plutus%2C%20Sargasan%2C%20Gandhinagar%2C%20Gujarat%20382419%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  services: [
    'Dine-in',
    'Kerbside Pickup',
    'Delivery',
    'Takeaway',
    'No-contact Delivery',
  ],
  features: [
    'Rooftop Seating',
    'Group Dining',
    'Good for Kids',
    'Free Parking',
    'Free Street Parking',
    'NFC Mobile Payments',
  ],
} as const;

/**
 * CAFE PRIDE PHOTOGRAPHY ASSETS
 * High-res widescreen (1672x941) & square culinary/ambience shots
 * stored in /public/assets/aistudio/
 */
export const RESTAURANT_IMAGES = {
  // High-res widescreen venue & signature dish shots (1672x941)
  interiorAngle: '/assets/aistudio/image_1e1a0af5.png',
  interiorPanoramic: '/assets/aistudio/image_03aad2da.png',
  interiorGrand: '/assets/aistudio/image_7fd74495.png',
  interiorTables: '/assets/aistudio/image_b2a9c291.png',
  signatureStarterWide: '/assets/aistudio/image_c303841e.png',

  // Rooftop evening backdrop + real Cafe Pride terrace shot
  rooftopNightBackdrop: '/src/assets/images/rooftop_night_ambience_1796294434062.jpg',
  rooftopTerraceReal: '/assets/aistudio/image_fe38e637.png',

  // Venue detail & ambience shots (200x200)
  interiorFourTop: '/assets/aistudio/image_5252dcf9.png',
  tableFlorals: '/assets/aistudio/image_20f34e3c.png',

  // Culinary & beverage photography (200x200)
  mocktailsLayered: '/assets/aistudio/image_44fe6a74.png',
  tandooriTrio: '/assets/aistudio/image_4ed2d587.png',
  wokCrispyVeggies: '/assets/aistudio/image_b356a51a.png',
  glazedPaneerRow: '/assets/aistudio/image_efc81055.png',
  mezzeClose: '/assets/aistudio/image_8cce23f3.png',
  mezzePlatter: '/assets/aistudio/image_53e082ad.png',
  mezzeCrisps: '/assets/aistudio/image_7f54ee55.png',
  stuffedWrap: '/assets/aistudio/image_2f2885d2.png',
  pennePasta: '/assets/aistudio/image_7f0d755c.png',
  pizzaVeggieBoard: '/assets/aistudio/image_f3f6766a.png',
  pizzaClassicBoard: '/assets/aistudio/image_83573f23.png',
  dessertSpheres: '/assets/aistudio/image_6f0ca676.png',
} as const;

export interface EditableMenuItem {
  id: string;
  slotCode: string;
  title: string;
  description: string;
  priceLabel: string;
  note: string;
  thumbnail: string;
  thumbnailAlt: string;
  isPlaceholder: true;
}

export interface EditableMenuCategory {
  id: string;
  name: string;
  subtitle: string;
  featuredImage: string;
  featuredIsCompact?: boolean;
  imageAlt: string;
  imageCaption: string;
  items: EditableMenuItem[];
}

/**
 * EDITABLE MENU DATA STRUCTURE
 * ---------------------------------------------------------------------------
 * Each slot displays real Cafe Pride culinary photography paired with an
 * editable dish title and price placeholder until finalized menu details
 * are supplied.
 */
export const EDITABLE_MENU_CATEGORIES: EditableMenuCategory[] = [
  {
    id: 'starters',
    name: 'Small Plates & Starters',
    subtitle: 'Category Layout · Editable Culinary Slots',
    featuredImage: RESTAURANT_IMAGES.signatureStarterWide,
    imageAlt: 'Cafe Pride crispy glazed starter platter garnished with sesame and herbs',
    imageCaption: 'Cafe Pride Kitchen · Crispy Glazed Platter Showcase',
    items: [
      {
        id: 'starter-01',
        slotCode: '01',
        title: 'Starter Dish Slot 01 (Editable)',
        description:
          'Prepared placeholder for the grilled trio platter pictured here — insert confirmed dish name, marinade notes, and portion details.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.tandooriTrio,
        thumbnailAlt: 'Cafe Pride grilled starter trio platters with green chutney',
        isPlaceholder: true,
      },
      {
        id: 'starter-02',
        slotCode: '02',
        title: 'Starter Dish Slot 02 (Editable)',
        description:
          'Prepared placeholder for the wok-tossed crispy vegetable dish shown — replace with confirmed dish title and spice level.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.wokCrispyVeggies,
        thumbnailAlt: 'Cafe Pride wok-tossed crispy vegetables with sesame and scallions',
        isPlaceholder: true,
      },
      {
        id: 'starter-03',
        slotCode: '03',
        title: 'Starter Dish Slot 03 (Editable)',
        description:
          'Prepared placeholder for the glazed cottage cheese appetizer shown — update with confirmed dish name and sauce description.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.glazedPaneerRow,
        thumbnailAlt: 'Cafe Pride glazed paneer cubes garnished with peppers and basil',
        isPlaceholder: true,
      },
      {
        id: 'starter-04',
        slotCode: '04',
        title: 'Starter Dish Slot 04 (Editable)',
        description:
          'Prepared placeholder for the Mediterranean-style mezze & dip pairing shown — customize with confirmed ingredients and pricing.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.mezzeClose,
        thumbnailAlt: 'Cafe Pride mezze dip, crisp salad, and savory bites on wooden board',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'mains',
    name: 'Fusion Mains & Platters',
    subtitle: 'Category Layout · Editable Culinary Slots',
    featuredImage: RESTAURANT_IMAGES.interiorTables,
    imageAlt: 'Cafe Pride set dining tables prepared for main course service',
    imageCaption: 'Cafe Pride Dining Hall · Main Course Table Service',
    items: [
      {
        id: 'main-01',
        slotCode: '01',
        title: 'Main Course Slot 01 (Editable)',
        description:
          'Prepared placeholder for the gourmet penne pasta dish pictured — update with confirmed sauce style, toppings, and price.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.pennePasta,
        thumbnailAlt: 'Cafe Pride penne pasta with olives, herbs, and cherry tomato',
        isPlaceholder: true,
      },
      {
        id: 'main-02',
        slotCode: '02',
        title: 'Main Course Slot 02 (Editable)',
        description:
          'Prepared placeholder for the signature artisanal pizza shown — replace with confirmed crust size, toppings, and price.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.pizzaVeggieBoard,
        thumbnailAlt: 'Cafe Pride artisanal vegetable and olive pizza on wooden board',
        isPlaceholder: true,
      },
      {
        id: 'main-03',
        slotCode: '03',
        title: 'Main Course Slot 03 (Editable)',
        description:
          'Prepared placeholder for the classic cheese pizza pictured — customize with confirmed house name and price.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.pizzaClassicBoard,
        thumbnailAlt: 'Cafe Pride freshly baked pizza served on dark wooden peel',
        isPlaceholder: true,
      },
      {
        id: 'main-04',
        slotCode: '04',
        title: 'Main Course Slot 04 (Editable)',
        description:
          'Prepared placeholder for the full sharing platter shown — ideal for group dining and rooftop gatherings.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.mezzePlatter,
        thumbnailAlt: 'Cafe Pride sharing mezze platter with dips, crisps, and salad',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'beverages',
    name: 'Beverages & Quick Bites',
    subtitle: 'Category Layout · Editable Beverage & Bite Slots',
    featuredImage: RESTAURANT_IMAGES.interiorPanoramic,
    imageAlt: 'Cafe Pride evening lounge and beverage counter atmosphere',
    imageCaption: 'Cafe Pride Lounge · Evening Refreshments & Service',
    items: [
      {
        id: 'bev-01',
        slotCode: '01',
        title: 'Beverage Slot 01 (Editable)',
        description:
          'Prepared placeholder for Cafe Pride’s signature layered mocktails shown — insert confirmed drink names and pricing.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.mocktailsLayered,
        thumbnailAlt: 'Cafe Pride signature layered mocktails served in tall glasses',
        isPlaceholder: true,
      },
      {
        id: 'bev-02',
        slotCode: '02',
        title: 'Cafe Bite Slot 02 (Editable)',
        description:
          'Prepared placeholder for the artisan stuffed wrap and dip pictured — update with filling options and price.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.stuffedWrap,
        thumbnailAlt: 'Cafe Pride stuffed wrap served with house dipping sauce',
        isPlaceholder: true,
      },
      {
        id: 'bev-03',
        slotCode: '03',
        title: 'Sharing Bite Slot 03 (Editable)',
        description:
          'Prepared placeholder for crisp flatbread strips & dip pairings shown — tailored for relaxed evening tables.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.mezzeCrisps,
        thumbnailAlt: 'Cafe Pride lavash crisps with creamy dip and fresh herb salad',
        isPlaceholder: true,
      },
      {
        id: 'bev-04',
        slotCode: '04',
        title: 'Beverage Slot 04 (Editable)',
        description:
          'Prepared placeholder for specialty coffees, coolers, or mocktail pairings served until 11:00 PM.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.tableFlorals,
        thumbnailAlt: 'Cafe Pride table floral centerpiece and dining backdrop',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts & Finales',
    subtitle: 'Category Layout · Editable Dessert Slots',
    featuredImage: RESTAURANT_IMAGES.interiorGrand,
    imageAlt: 'Cafe Pride spacious interior dining room during evening service',
    imageCaption: 'Cafe Pride Dining Hall · Evening Dessert Service',
    items: [
      {
        id: 'des-01',
        slotCode: '01',
        title: 'Dessert Slot 01 (Editable)',
        description:
          'Prepared placeholder for the pistachio-garnished dessert spheres shown on a speckled plate — add confirmed dessert name and price.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.dessertSpheres,
        thumbnailAlt: 'Cafe Pride pistachio-topped dessert spheres with chocolate drizzle',
        isPlaceholder: true,
      },
      {
        id: 'des-02',
        slotCode: '02',
        title: 'Dessert Slot 02 (Editable)',
        description:
          'Prepared placeholder for warm sweets and patisserie favorites suited for family and group dining.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.rooftopTerraceReal,
        thumbnailAlt: 'Cafe Pride evening rooftop table with floral arrangement',
        isPlaceholder: true,
      },
      {
        id: 'des-03',
        slotCode: '03',
        title: 'Dessert Slot 03 (Editable)',
        description:
          'Prepared placeholder for chilled desserts available for dine-in, takeaway, or delivery until 11:00 PM.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.mocktailsLayered,
        thumbnailAlt: 'Cafe Pride chilled layered refreshments',
        isPlaceholder: true,
      },
      {
        id: 'des-04',
        slotCode: '04',
        title: 'Dessert Slot 04 (Editable)',
        description:
          'Prepared placeholder for celebratory table desserts and after-dinner pairings.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        thumbnail: RESTAURANT_IMAGES.interiorFourTop,
        thumbnailAlt: 'Cafe Pride cozy four-seat dining table setup',
        isPlaceholder: true,
      },
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Spaces & Ambience' | 'Culinary Plates' | 'Beverages & Sweets';
  caption: string;
  image: string;
  resolutionType: 'wide' | 'square';
}

export const GALLERY_WIDE_ITEMS: GalleryItem[] = [
  {
    id: 'gal-wide-1',
    title: 'Main Dining Room & Linear Ceiling',
    category: 'Spaces & Ambience',
    caption: 'Cafe Pride · Warm architectural ceiling lighting and curved terracotta seating',
    image: RESTAURANT_IMAGES.interiorAngle,
    resolutionType: 'wide',
  },
  {
    id: 'gal-wide-2',
    title: 'Crispy Glazed Fusion Platter',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Wok-glazed bites finished with sesame, scallions, and cherry tomatoes',
    image: RESTAURANT_IMAGES.signatureStarterWide,
    resolutionType: 'wide',
  },
  {
    id: 'gal-wide-3',
    title: 'Panoramic Evening Lounge',
    category: 'Spaces & Ambience',
    caption: 'Cafe Pride · Open dining floor overlooking twilight windows at The Plutus',
    image: RESTAURANT_IMAGES.interiorPanoramic,
    resolutionType: 'wide',
  },
  {
    id: 'gal-wide-4',
    title: 'Grand Hall & Wall Relief',
    category: 'Spaces & Ambience',
    caption: 'Cafe Pride · Spacious group dining arrangement with sculpted feature wall',
    image: RESTAURANT_IMAGES.interiorGrand,
    resolutionType: 'wide',
  },
  {
    id: 'gal-wide-5',
    title: 'Brass-Trimmed Table Gallery',
    category: 'Spaces & Ambience',
    caption: 'Cafe Pride · Crisp glassware, folded burgundy linens, and fresh floral vases',
    image: RESTAURANT_IMAGES.interiorTables,
    resolutionType: 'wide',
  },
];

export const GALLERY_SQUARE_ITEMS: GalleryItem[] = [
  {
    id: 'gal-sq-1',
    title: 'Rooftop Evening Florals',
    category: 'Spaces & Ambience',
    caption: 'Cafe Pride · Open-air rooftop tables illuminated for evening dining',
    image: RESTAURANT_IMAGES.rooftopTerraceReal,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-2',
    title: 'Signature Layered Mocktails',
    category: 'Beverages & Sweets',
    caption: 'Cafe Pride · Vibrant layered refreshments served chilled',
    image: RESTAURANT_IMAGES.mocktailsLayered,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-3',
    title: 'Tandoori Starter Trio',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Three-style grilled appetizers with mint chutney',
    image: RESTAURANT_IMAGES.tandooriTrio,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-4',
    title: 'Artisanal Penne Pasta',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Herb-tossed penne with olives and cherry tomatoes',
    image: RESTAURANT_IMAGES.pennePasta,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-5',
    title: 'Gourmet Garden Pizza',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Stone-baked vegetable and olive pizza on wooden board',
    image: RESTAURANT_IMAGES.pizzaVeggieBoard,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-6',
    title: 'Wok-Tossed Chili Greens',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Crispy wok vegetables glazed with sesame and scallions',
    image: RESTAURANT_IMAGES.wokCrispyVeggies,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-7',
    title: 'Glazed Paneer Presentation',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Seared paneer medallions over spiced reduction',
    image: RESTAURANT_IMAGES.glazedPaneerRow,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-8',
    title: 'Mediterranean Sharing Platter',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · House dips, crisps, falafel bites, and herb salad',
    image: RESTAURANT_IMAGES.mezzePlatter,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-9',
    title: 'Pistachio Dessert Spheres',
    category: 'Beverages & Sweets',
    caption: 'Cafe Pride · Rich chocolate-dusted spheres plated with pistachio',
    image: RESTAURANT_IMAGES.dessertSpheres,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-10',
    title: 'Stuffed Artisan Wrap',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Folded warm wrap plated with creamy dipping sauce',
    image: RESTAURANT_IMAGES.stuffedWrap,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-11',
    title: 'Classic Cheese Board Pizza',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Served hot on dark hardwood peel with table seasonings',
    image: RESTAURANT_IMAGES.pizzaClassicBoard,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-12',
    title: 'Hummus & Herb Tabbouleh',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Freshly plated mezze bowl detail',
    image: RESTAURANT_IMAGES.mezzeClose,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-13',
    title: 'Crisp Lavash & Dips',
    category: 'Culinary Plates',
    caption: 'Cafe Pride · Hand-cut lavash ribbons with Trio dips',
    image: RESTAURANT_IMAGES.mezzeCrisps,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-14',
    title: 'Intimate Four-Seat Table',
    category: 'Spaces & Ambience',
    caption: 'Cafe Pride · Comfortable dining seating arranged for small groups',
    image: RESTAURANT_IMAGES.interiorFourTop,
    resolutionType: 'square',
  },
  {
    id: 'gal-sq-15',
    title: 'Hospitality Table Bouquet',
    category: 'Spaces & Ambience',
    caption: 'Cafe Pride · Fresh floral welcome in the main dining hall',
    image: RESTAURANT_IMAGES.tableFlorals,
    resolutionType: 'square',
  },
];

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  ...GALLERY_WIDE_ITEMS,
  ...GALLERY_SQUARE_ITEMS,
];

export interface VerifiedHighlightCard {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  verifiedDetail: string;
}

export const VERIFIED_PROFILE_HIGHLIGHTS: VerifiedHighlightCard[] = [
  {
    id: 'hl-1',
    index: '01',
    title: '4.7-Star Google Reputation',
    category: 'Verified Google Business Profile',
    summary:
      'Rated 4.7 out of 5 stars across 114 Google reviews, reflecting consistent guest appreciation for Cafe Pride’s fusion kitchen and hospitality in Sargasan.',
    verifiedDetail: '4.7 ★ Rating · 114 Google Reviews',
  },
  {
    id: 'hl-2',
    index: '02',
    title: 'Signature Rooftop Seating',
    category: 'Dining Environment',
    summary:
      'An open-air rooftop setting elevated above The Plutus, ideal for relaxed evening conversations and dining until 11:00 PM.',
    verifiedDetail: 'Rooftop Seating · Open until 11:00 PM',
  },
  {
    id: 'hl-3',
    index: '03',
    title: 'Built for Groups & Families',
    category: 'Guest Experience',
    summary:
      'Thoughtfully arranged for group dining celebrations and welcoming for guests of all ages with a family-friendly atmosphere.',
    verifiedDetail: 'Group Dining · Good for Kids',
  },
  {
    id: 'hl-4',
    index: '04',
    title: 'Accessible Luxury Value',
    category: 'Pricing & Convenience',
    summary:
      'Modern fusion dining positioned comfortably at ₹600–₹800 per person, supported by free parking and seamless NFC mobile payments.',
    verifiedDetail: '₹600–₹800 per person · Free Parking · NFC Payments',
  },
  {
    id: 'hl-5',
    index: '05',
    title: 'Five Flexible Service Modes',
    category: 'Service Options',
    summary:
      'Enjoy full table service via Dine-in, or order conveniently through Kerbside Pickup, Takeaway, Delivery, and No-contact Delivery.',
    verifiedDetail: 'Dine-in · Takeaway · Delivery · Kerbside Pickup',
  },
];
