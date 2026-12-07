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
 * BLACK BIRD'S CAFE MEDIA SLOTS
 * Slots stay empty ("") until original Black Bird's Cafe photos are uploaded.
 * ResilientImage renders branded matte-black & burnt-orange visual frames with
 * zero broken image requests and zero recycled or AI food photography.
 */
export const RESTAURANT_IMAGES = {
  heroShowcase: '',
  aboutShowcase: '',
  experienceBackdrop: '',
  experienceHighlight: '',
  celebrationsBirthday: '',
  celebrationsAnniversary: '',
  celebrationsGathering: '',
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
 * Exact dishes & prices will be populated strictly from uploaded menu images.
 */
export const MENU_CATEGORIES: MenuCategorySlot[] = [
  {
    id: 'pizza',
    code: '01',
    name: 'Pizza',
    subtitle: 'Category 01 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Pizza Showcase",
    imageCaption: "Black Bird's Cafe · Pizza Selection",
    slots: [
      {
        id: 'pizza-01',
        slotCode: '01',
        title: 'Pizza Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe pizza menu image to display exact pizza varieties and verified prices here.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Pizza thumbnail slot",
      },
      {
        id: 'pizza-02',
        slotCode: '02',
        title: 'Specialty Pizza Slot (From Menu Photo)',
        description:
          'Ready to display additional house-special or classic pizzas directly from your uploaded menu card.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Pizza dish slot",
      },
    ],
  },
  {
    id: 'burgers',
    code: '02',
    name: 'Burgers',
    subtitle: 'Category 02 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Burgers Showcase",
    imageCaption: "Black Bird's Cafe · Burgers Selection",
    slots: [
      {
        id: 'burgers-01',
        slotCode: '01',
        title: 'Burger Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe burger menu photo to populate exact burger names and verified prices.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Burgers thumbnail slot",
      },
      {
        id: 'burgers-02',
        slotCode: '02',
        title: 'Signature Burger Slot (From Menu Photo)',
        description:
          'Ready for classic, cheese, or signature burger selections directly from your menu card.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Burgers dish slot",
      },
    ],
  },
  {
    id: 'sandwiches',
    code: '03',
    name: 'Sandwiches',
    subtitle: 'Category 03 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Sandwiches Showcase",
    imageCaption: "Black Bird's Cafe · Sandwiches Selection",
    slots: [
      {
        id: 'sandwiches-01',
        slotCode: '01',
        title: 'Sandwich Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe sandwich menu image to show verified grilled, club, and toast options.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Sandwiches thumbnail slot",
      },
      {
        id: 'sandwiches-02',
        slotCode: '02',
        title: 'Grilled Sandwich Slot (From Menu Photo)',
        description:
          'Prepared to mirror exact sandwich names and prices from the cafe menu photograph.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Sandwiches dish slot",
      },
    ],
  },
  {
    id: 'thick-shakes',
    code: '04',
    name: 'Thick Shakes',
    subtitle: 'Category 04 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Thick Shakes Showcase",
    imageCaption: "Black Bird's Cafe · Thick Shakes Selection",
    slots: [
      {
        id: 'shakes-01',
        slotCode: '01',
        title: 'Thick Shake Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe beverage & shake menu image to populate exact shake flavors and prices.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Thick Shakes thumbnail slot",
      },
      {
        id: 'shakes-02',
        slotCode: '02',
        title: 'Special Thick Shake Slot (From Menu Photo)',
        description:
          'Ready for chocolate, oreo, berry, or signature thick shakes listed on your cafe menu.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Thick Shakes dish slot",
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
          "Upload Black Bird's Cafe Maggi menu section to display exact styles and verified pricing.",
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
    subtitle: 'Category 06 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Pasta Showcase",
    imageCaption: "Black Bird's Cafe · Pasta Selection",
    slots: [
      {
        id: 'pasta-01',
        slotCode: '01',
        title: 'Pasta Menu Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe pasta menu image to populate exact sauce styles and verified prices.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Pasta thumbnail slot",
      },
      {
        id: 'pasta-02',
        slotCode: '02',
        title: 'Baked & Saucy Pasta Slot (From Menu Photo)',
        description:
          'Ready to showcase white, red, pink, or baked pasta items directly from the menu card.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Pasta dish slot",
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
    subtitle: 'Category 08 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Chinese & Fast Food Showcase",
    imageCaption: "Black Bird's Cafe · Chinese & Fast Food",
    slots: [
      {
        id: 'chinese-01',
        slotCode: '01',
        title: 'Chinese & Fast Food Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe Chinese/Fast Food menu image to display exact items and prices.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Chinese thumbnail slot",
      },
      {
        id: 'chinese-02',
        slotCode: '02',
        title: 'Noodles & Starters Slot (From Menu Photo)',
        description:
          'Prepared for Indo-Chinese starters, noodles, and fast-food favorites straight from your menu.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Fast Food dish slot",
      },
    ],
  },
  {
    id: 'coffee-mocktails',
    code: '09',
    name: 'Coffee & Mocktails',
    subtitle: 'Category 09 · Pending Uploaded Menu Image',
    featuredImage: '',
    imageAlt: "Black Bird's Cafe Coffee & Mocktails Showcase",
    imageCaption: "Black Bird's Cafe · Coffee & Mocktails",
    slots: [
      {
        id: 'coffee-01',
        slotCode: '01',
        title: 'Coffee & Mocktail Items (From Menu Photo)',
        description:
          "Upload Black Bird's Cafe beverage menu image to display exact coffees, coolers, and prices.",
        priceLabel: '₹ — From Menu',
        note: 'No Invented Dishes or Prices',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Coffee thumbnail slot",
      },
      {
        id: 'coffee-02',
        slotCode: '02',
        title: 'Refreshers & Mocktails Slot (From Menu Photo)',
        description:
          'Ready for hot coffees, cold brews, and signature mocktails listed on your cafe menu.',
        priceLabel: '₹ — From Menu',
        note: 'Dine-in & Takeaway',
        thumbnail: '',
        thumbnailAlt: "Black Bird's Cafe Mocktails dish slot",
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
    title: "Black Bird's Cafe Exterior & Signboard",
    category: 'Cafe & Ambience',
    caption: "Black Bird's Cafe · 325, Pearl Villa and Plaza, Naroda, Ahmedabad",
    image: '',
    resolutionType: 'wide',
  },
  {
    id: 'bbc-wide-2',
    title: 'Signature Cafe Dining Hall',
    category: 'Cafe & Ambience',
    caption: "Black Bird's Cafe · Welcoming indoor seating for friends and families",
    image: '',
    resolutionType: 'wide',
  },
  {
    id: 'bbc-wide-3',
    title: 'Signature Food & Beverage Spread',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Freshly prepared pizzas, shakes, pasta, and cafe bites",
    image: '',
    resolutionType: 'wide',
  },
];

export const GALLERY_SQUARE_ITEMS: GalleryItem[] = [
  {
    id: 'bbc-sq-1',
    title: 'Birthday Party Setup',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Dedicated space for Birthday Parties in Naroda",
    image: '',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-2',
    title: 'Anniversary Celebration Decor',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Intimate table decor for Anniversary Celebrations",
    image: '',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-3',
    title: 'Handcrafted Pizzas & Pasta',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Served fresh from the kitchen every day",
    image: '',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-4',
    title: 'Burgers, Sandwiches & Frankie',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Popular dine-in and takeaway cafe classics",
    image: '',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-5',
    title: 'Thick Shakes, Coffee & Mocktails',
    category: 'Food & Beverages',
    caption: "Black Bird's Cafe · Chilled thick shakes and handcrafted refreshers",
    image: '',
    resolutionType: 'square',
  },
  {
    id: 'bbc-sq-6',
    title: 'Group & Family Celebrations',
    category: 'Celebrations',
    caption: "Black Bird's Cafe · Hosting all types of celebrations until 11:00 PM",
    image: '',
    resolutionType: 'square',
  },
];

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  ...GALLERY_WIDE_ITEMS,
  ...GALLERY_SQUARE_ITEMS,
];
