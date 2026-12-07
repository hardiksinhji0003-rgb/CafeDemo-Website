export const RESTAURANT_INFO = {
  name: "Black Bird's Cafe",
  businessType: 'Cafe & Restaurant',
  rating: '4.4',
  reviewCount: 479,
  address:
    '325, Pearl Villa and Plaza, Near Shalby Hospital, Naroda, Ahmedabad, Gujarat 382350.',
  shortLocation: 'Pearl Villa and Plaza, Naroda, Ahmedabad',
  phoneDisplay: '+91 93166 76958',
  phoneHref: 'tel:+919316676958',
  whatsappNumber: '919316676958',
  whatsappHref:
    "https://wa.me/919316676958?text=Hello%20Black%20Bird's%20Cafe%2C%20I%20would%20like%20to%20inquire%20about%20dining%2C%20takeaway%2C%20or%20celebration%20bookings.",
  openingHours: 'Every day, 10:00 AM – 11:00 PM',
  services: ['Dine-in', 'Takeaway'],
  celebrations: [
    'Birthday Parties',
    'Anniversary Celebrations',
    'All Types of Celebrations',
  ],
  mapsUrl: 'https://maps.app.goo.gl/irsnTZGZz3AUNiVLA',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=325%2C%20Pearl%20Villa%20and%20Plaza%2C%20Near%20Shalby%20Hospital%2C%20Naroda%2C%20Ahmedabad%2C%20Gujarat%20382350&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

/**
 * AUTHENTIC BLACK BIRD'S CAFE PHOTOGRAPHY
 * Carefully verified and mapped from the uploaded business & food photos.
 */
export const RESTAURANT_IMAGES = {
  heroShowcase: '/assets/aistudio/image_d18577bf.png',
  aboutShowcase: '/assets/aistudio/image_f7e3c36b.png',
  experienceBackdrop: '/assets/aistudio/image_49ba2ad2.png',
  experienceHighlight: '/assets/aistudio/image_feaa2974.png',
  celebrationsBirthday: '/assets/aistudio/image_4a44ed5d.png',
  celebrationsAnniversary: '/assets/aistudio/image_0602152e.png',
  celebrationsGathering: '/assets/aistudio/image_b0f8b6ba.png',
} as const;

export interface MenuCategorySlot {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  featuredImage: string;
  imageAlt: string;
  imageCaption: string;
  slots: Array<{
    id: string;
    slotCode: string;
    title: string;
    description: string;
    priceLabel: string;
    note: string;
    thumbnail: string;
    thumbnailAlt: string;
  }>;
}

/**
 * 9 VERIFIED BLACK BIRD'S CAFE FOOD CATEGORIES
 * Real uploaded food photographs are mapped to matching categories;
 * exact menu dish names & prices stay non-invented until menu card photos are provided.
 */
export const MENU_CATEGORIES: MenuCategorySlot[] = [
  {
    id: 'pizza',
    code: '01',
    name: 'Pizza',
    subtitle: 'Category 01 · Real Cafe Photography',
    featuredImage: '/assets/aistudio/image_1d019da2.png',
    imageAlt: "Freshly baked cheesy pizza served at Black Bird's Cafe",
    imageCaption: "Black Bird's Cafe · Pizza Selection",
    slots: [
      {
        id: 'pizza-01',
        slotCode: '01',
        title: 'Pizza Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe pizza menu image to display exact pizza varieties and verified prices here.",
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_1d019da2.png',
        thumbnailAlt: "Freshly baked pizza at Black Bird's Cafe",
      },
      {
        id: 'pizza-02',
        slotCode: '02',
        title: 'Specialty Pizza Slot (From Menu Photo)',
        description:
          'Ready to display additional house-special or classic pizzas directly from your uploaded menu card.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_0c1f7005.png',
        thumbnailAlt: "Loaded onion specialty pizza at Black Bird's Cafe",
      },
    ],
  },
  {
    id: 'burgers',
    code: '02',
    name: 'Burgers',
    subtitle: 'Category 02 · Real Cafe Photography',
    featuredImage: '/assets/aistudio/image_d75b312f.png',
    imageAlt: "Loaded cafe burger and crisp seasoned fries at Black Bird's Cafe",
    imageCaption: "Black Bird's Cafe · Burgers Selection",
    slots: [
      {
        id: 'burgers-01',
        slotCode: '01',
        title: 'Burger Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe burger menu photo to populate exact burger names and verified prices.",
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_d75b312f.png',
        thumbnailAlt: "Black Bird's Cafe cheesy burger with fries",
      },
      {
        id: 'burgers-02',
        slotCode: '02',
        title: 'Signature Burger Slot (From Menu Photo)',
        description:
          'Ready for classic, cheese, or signature burger selections directly from your menu card.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_94b8903a.png',
        thumbnailAlt: "Cafe burger and seasoned fries platter",
      },
    ],
  },
  {
    id: 'sandwiches',
    code: '03',
    name: 'Sandwiches',
    subtitle: 'Category 03 · Real Cafe Photography',
    featuredImage: '/assets/aistudio/image_e7293207.png',
    imageAlt: "Golden corn and cheese grilled sandwich at Black Bird's Cafe",
    imageCaption: "Black Bird's Cafe · Sandwiches Selection",
    slots: [
      {
        id: 'sandwiches-01',
        slotCode: '01',
        title: 'Sandwich Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe sandwich menu image to display verified grilled, club, and toast options.",
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_e7293207.png',
        thumbnailAlt: "Corn cheese grilled sandwich at Black Bird's Cafe",
      },
      {
        id: 'sandwiches-02',
        slotCode: '02',
        title: 'Grilled Sandwich Slot (From Menu Photo)',
        description:
          'Prepared to mirror exact sandwich names and prices from the cafe menu photograph.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_83919674.png',
        thumbnailAlt: "Grilled sandwich platter at Black Bird's Cafe",
      },
    ],
  },
  {
    id: 'thick-shakes',
    code: '04',
    name: 'Thick Shakes',
    subtitle: 'Category 04 · Real Cafe Photography',
    featuredImage: '/assets/aistudio/image_6e16a230.png',
    imageAlt: "Chocolate thick shake with Black Bird's Cafe menu and garlic bread",
    imageCaption: "Black Bird's Cafe · Thick Shakes Selection",
    slots: [
      {
        id: 'shakes-01',
        slotCode: '01',
        title: 'Thick Shake Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe shake menu image to populate exact shake flavors and verified prices.",
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_6e16a230.png',
        thumbnailAlt: "Chocolate thick shake at Black Bird's Cafe",
      },
      {
        id: 'shakes-02',
        slotCode: '02',
        title: 'Special Thick Shake Slot (From Menu Photo)',
        description:
          'Ready for chocolate, oreo, berry, or signature thick shakes listed on your cafe menu.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_e93120a2.png',
        thumbnailAlt: "Chocolate dessert bowl at Black Bird's Cafe",
      },
    ],
  },
  {
    id: 'maggi',
    code: '05',
    name: 'Maggi',
    subtitle: 'Category 05 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Maggi Showcase",
    imageCaption: "Black Bird's Cafe · Maggi Selection",
    slots: [
      {
        id: 'maggi-01',
        slotCode: '01',
        title: 'Maggi Varieties (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe Maggi section photo to display exact styles and verified pricing.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Maggi thumbnail slot",
      },
      {
        id: 'maggi-02',
        slotCode: '02',
        title: 'Chef Special Maggi Slot (From Menu Photo)',
        description:
          'Prepared to list masala, cheese, or cafe special Maggi entries straight from your menu.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Maggi dish slot",
      },
    ],
  },
  {
    id: 'pasta',
    code: '06',
    name: 'Pasta',
    subtitle: 'Category 06 · Real Cafe Photography',
    featuredImage: '/assets/aistudio/image_e93120a2.png',
    imageAlt: "Saucy cafe pasta served on wooden table at Black Bird's Cafe",
    imageCaption: "Black Bird's Cafe · Pasta Selection",
    slots: [
      {
        id: 'pasta-01',
        slotCode: '01',
        title: 'Pasta Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe pasta menu image to populate exact sauce styles and verified prices.",
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_e93120a2.png',
        thumbnailAlt: "Saucy pasta served at Black Bird's Cafe",
      },
      {
        id: 'pasta-02',
        slotCode: '02',
        title: 'Baked & Saucy Pasta Slot (From Menu Photo)',
        description:
          'Ready to showcase white, red, pink, or baked pasta items directly from the menu card.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_1d019da2.png',
        thumbnailAlt: "Oven baked specialty dish at Black Bird's Cafe",
      },
    ],
  },
  {
    id: 'frankie',
    code: '07',
    name: 'Frankie',
    subtitle: 'Category 07 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Frankie Showcase",
    imageCaption: "Black Bird's Cafe · Frankie Selection",
    slots: [
      {
        id: 'frankie-01',
        slotCode: '01',
        title: 'Frankie Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe frankie menu image to display exact rolls and verified prices.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Frankie thumbnail slot",
      },
      {
        id: 'frankie-02',
        slotCode: '02',
        title: 'Loaded Frankie Slot (From Menu Photo)',
        description:
          'Ready for exact frankie fillings and prices read directly from your uploaded menu.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Frankie dish slot",
      },
    ],
  },
  {
    id: 'chinese',
    code: '08',
    name: 'Chinese / Fast Food',
    subtitle: 'Category 08 · Real Cafe Photography',
    featuredImage: '/assets/aistudio/image_94b8903a.png',
    imageAlt: "Crisp fast food fries and cafe platter at Black Bird's Cafe",
    imageCaption: "Black Bird's Cafe · Chinese & Fast Food",
    slots: [
      {
        id: 'chinese-01',
        slotCode: '01',
        title: 'Chinese & Fast Food Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe Chinese/Fast Food menu image to display exact items and prices.",
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_94b8903a.png',
        thumbnailAlt: "Crispy cafe fries and fast food plate",
      },
      {
        id: 'chinese-02',
        slotCode: '02',
        title: 'Noodles & Starters Slot (From Menu Photo)',
        description:
          'Prepared for Indo-Chinese starters, noodles, and fast-food favorites straight from your menu.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_d75b312f.png',
        thumbnailAlt: "Seasoned fries and cafe snack platter",
      },
    ],
  },
  {
    id: 'coffee-mocktails',
    code: '09',
    name: 'Coffee & Mocktails',
    subtitle: 'Category 09 · Real Cafe Photography',
    featuredImage: '/assets/aistudio/image_79d7c54c.png',
    imageAlt: "Hot brewed cafe beverage in ceramic cup at Black Bird's Cafe",
    imageCaption: "Black Bird's Cafe · Coffee & Mocktails",
    slots: [
      {
        id: 'coffee-01',
        slotCode: '01',
        title: 'Coffee & Mocktail Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe beverage menu image to display exact coffees, coolers, and prices.",
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_79d7c54c.png',
        thumbnailAlt: "Warm brewed coffee at Black Bird's Cafe",
      },
      {
        id: 'coffee-02',
        slotCode: '02',
        title: 'Refreshers & Mocktails Slot (From Menu Photo)',
        description:
          'Ready for hot coffees, cold brews, and signature mocktails listed on your cafe menu.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '/assets/aistudio/image_6e16a230.png',
        thumbnailAlt: "Iced chocolate cafe drink at Black Bird's Cafe",
      },
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Cafe & Ambience' | 'Food & Beverages' | 'Celebrations';
  caption: string;
  image: string;
  resolutionType: 'wide' | 'square';
}

export const GALLERY_WIDE_ITEMS: GalleryItem[] = [
  {
    id: 'bbc-wide-1',
    title: "Black Bird's Cafe Brick Signage & Lounge",
    category: 'Cafe & Ambience',
    caption: "Black Bird's Cafe · 325, Pearl Villa and Plaza, Naroda, Ahmedabad",
    image: '/assets/aistudio/image_d18577bf.png',
    resolutionType: 'wide',
  },
  {
    id: 'bbc-wide-2',
    title: 'Black & Gold Birthday Ring Setup',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Custom balloon arch & foliage ceiling for birthday parties",
    image: '/assets/aistudio/image_4a44ed5d.png',
    resolutionType: 'wide',
  },
  {
    id: 'bbc-wide-3',
    title: 'Oven-Fresh Cheesy Pizza',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Handcrafted golden-crust cheese pizza served hot",
    image: '/assets/aistudio/image_1d019da2.png',
    resolutionType: 'wide',
  },
  {
    id: 'bbc-wide-4',
    title: 'Rose-Petal & Candlelight Table',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Intimate heart-shaped rose petal setup for anniversaries",
    image: '/assets/aistudio/image_0602152e.png',
    resolutionType: 'wide',
  },
  {
    id: 'bbc-wide-5',
    title: 'Candlelit Grilled Sandwich Platter',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Crisp grilled sandwiches served for evening dining",
    image: '/assets/aistudio/image_83919674.png',
    resolutionType: 'wide',
  },
];

export const GALLERY_SQUARE_ITEMS: GalleryItem[] = [
  {
    id: 'bbc-sq-1',
    title: "Black Bird's Cafe Glass Entrance",
    category: 'Cafe & Ambience',
    caption: "Black Bird's Cafe · Signature winged emblem entrance doors in Naroda",
    image: '/assets/aistudio/image_f7e3c36b.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-2',
    title: 'Brick Wall & Warm Edison Lights',
    category: 'Cafe & Ambience',
    caption: "Black Bird's Cafe · Iconic brick feature wall with glowing filament lamps",
    image: '/assets/aistudio/image_fe435b0a.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-3',
    title: 'Evening Outdoor Courtyard',
    category: 'Cafe & Ambience',
    caption: "Black Bird's Cafe · Illuminated winged bird sign over evening lounge seating",
    image: '/assets/aistudio/image_feaa2974.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-4',
    title: 'Cozy Lounge & Vine Ceiling',
    category: 'Cafe & Ambience',
    caption: "Black Bird's Cafe · Plush sofa seating with hanging greenery and rope screens",
    image: '/assets/aistudio/image_49ba2ad2.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-5',
    title: 'Indoor Celebration Lounge',
    category: 'Cafe & Ambience',
    caption: "Black Bird's Cafe · Relaxed corner seating ready for private group gatherings",
    image: '/assets/aistudio/image_5fadc82b.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-6',
    title: 'Creamy Pasta & Choco Dessert',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Fresh pasta bowl & chocolate treat with cafe menu",
    image: '/assets/aistudio/image_e93120a2.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-7',
    title: 'Chocolate Thick Shake & Garlic Bread',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Rich chocolate shake paired with crispy toast & sandwiches",
    image: '/assets/aistudio/image_6e16a230.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-8',
    title: 'Loaded Cafe Burger & Fries',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Signature burger platter with crisp golden fries",
    image: '/assets/aistudio/image_d75b312f.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-9',
    title: 'Smoky Onion & Cheese Pizza',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Stone-baked pizza topped with melted cheese & onions",
    image: '/assets/aistudio/image_0c1f7005.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-10',
    title: 'Golden Corn Cheese Sandwich',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Double-layered grilled corn & cheese toast",
    image: '/assets/aistudio/image_e7293207.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-11',
    title: 'Club Sandwich & Seasoned Fries',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Crisp toasted club sandwich with thick-cut fries",
    image: '/assets/aistudio/image_94b8903a.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-12',
    title: 'Hot Ceramic Cup Brew',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Warm freshly brewed cup served in artisan stoneware",
    image: '/assets/aistudio/image_79d7c54c.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-13',
    title: 'Red & Gold Birthday Lounge',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Signature birthday celebration setup with custom foil letters",
    image: '/assets/aistudio/image_b0f8b6ba.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-14',
    title: 'Silver Canopy Cake Celebration',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Illuminated Happy Birthday canopy with cake table",
    image: '/assets/aistudio/image_bf5d9ebb.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-15',
    title: 'Candlelit Rose-Petal Aisle',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Festive black & yellow birthday arch with rose petals",
    image: '/assets/aistudio/image_29136c8b.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-16',
    title: 'Pastel & Gold Birthday Arch',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Glowing neon birthday backdrop with lounge seating",
    image: '/assets/aistudio/image_c5c8c6f4.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-17',
    title: 'Crimson & Black Party Backdrop',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Dramatic balloon ceiling & rose-petal celebration booth",
    image: '/assets/aistudio/image_84c73fb7.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-18',
    title: 'Ruby Heart Balloon Booth',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Crimson heart arch with canopy lights for milestone parties",
    image: '/assets/aistudio/image_bbc75e73.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-19',
    title: 'Private Celebration Canopy',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Red, white & black balloon arch with sofa seating",
    image: '/assets/aistudio/image_201894c4.png',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-20',
    title: 'Golden Pearl Event Decor',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Elegant white, silver & gold balloon styling for events",
    image: '/assets/aistudio/image_f39c8f64.png',
    resolutionType: 'square',
  },
];

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  ...GALLERY_WIDE_ITEMS,
  ...GALLERY_SQUARE_ITEMS,
];
