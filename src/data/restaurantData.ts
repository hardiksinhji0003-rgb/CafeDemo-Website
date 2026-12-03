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

export const RESTAURANT_IMAGES = {
  heroRooftop: '/src/assets/images/hero_rooftop_dining_1796294432472.jpg',
  aboutTable: '/src/assets/images/about_fusion_table_1796294432355.jpg',
  menuAppetizer: '/src/assets/images/menu_fusion_appetizer_1796294432351.jpg',
  menuEntree: '/src/assets/images/menu_fusion_entree_1796294433368.jpg',
  menuBeverage: '/src/assets/images/menu_artisan_beverage_1796294433963.jpg',
  rooftopNight: '/src/assets/images/rooftop_night_ambience_1796294434062.jpg',
} as const;

export interface EditableMenuItem {
  id: string;
  slotCode: string;
  title: string;
  description: string;
  priceLabel: string;
  note: string;
  isPlaceholder: true;
}

export interface EditableMenuCategory {
  id: string;
  name: string;
  subtitle: string;
  featuredImage: string;
  imageAlt: string;
  imageCaption: string;
  items: EditableMenuItem[];
}

/**
 * EDITABLE MENU DATA STRUCTURE
 * ---------------------------------------------------------------------------
 * Replace the sample placeholder categories, dish names, descriptions, and
 * price labels below once Cafe Pride's confirmed culinary catalog is finalized.
 */
export const EDITABLE_MENU_CATEGORIES: EditableMenuCategory[] = [
  {
    id: 'starters',
    name: 'Small Plates & Starters',
    subtitle: 'Category Layout · Editable Culinary Slots',
    featuredImage: RESTAURANT_IMAGES.menuAppetizer,
    imageAlt: 'Illustrative fusion small plates presentation on dark ceramicware',
    imageCaption: 'Illustrative plating concept · Editable starter showcase',
    items: [
      {
        id: 'starter-01',
        slotCode: '01',
        title: 'Starter Dish Slot 01 (Editable)',
        description:
          'Prepared placeholder for Cafe Pride’s signature fusion appetizer — insert confirmed dish title, key ingredients, and spice notes.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'starter-02',
        slotCode: '02',
        title: 'Starter Dish Slot 02 (Editable)',
        description:
          'Prepared placeholder for shareable rooftop table plates suited for group dining and family gatherings.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'starter-03',
        slotCode: '03',
        title: 'Starter Dish Slot 03 (Editable)',
        description:
          'Prepared placeholder for artisanal fusion bites — configure dietary markers and portion details upon menu finalization.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'starter-04',
        slotCode: '04',
        title: 'Starter Dish Slot 04 (Editable)',
        description:
          'Prepared placeholder for crisp continental-inspired small plates paired with house-crafted accompaniments.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'mains',
    name: 'Fusion Mains & Bowls',
    subtitle: 'Category Layout · Editable Culinary Slots',
    featuredImage: RESTAURANT_IMAGES.menuEntree,
    imageAlt: 'Illustrative gourmet fusion entree served in warm bronze stoneware',
    imageCaption: 'Illustrative main course concept · Editable entree showcase',
    items: [
      {
        id: 'main-01',
        slotCode: '01',
        title: 'Main Course Slot 01 (Editable)',
        description:
          'Prepared placeholder for Cafe Pride’s chef-curated fusion main course — update with confirmed entrée name and accompaniments.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'main-02',
        slotCode: '02',
        title: 'Main Course Slot 02 (Editable)',
        description:
          'Prepared placeholder for signature fusion bowls and platters tailored for dine-in, takeaway, or delivery.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'main-03',
        slotCode: '03',
        title: 'Main Course Slot 03 (Editable)',
        description:
          'Prepared placeholder for hearth-inspired specialties and shareable group dining entrées.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'main-04',
        slotCode: '04',
        title: 'Main Course Slot 04 (Editable)',
        description:
          'Prepared placeholder for contemporary pasta, grill, or regional-fusion plates within the ₹600–₹800 per person range.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'beverages',
    name: 'Craft Beverages & Coffee',
    subtitle: 'Category Layout · Editable Beverage Slots',
    featuredImage: RESTAURANT_IMAGES.menuBeverage,
    imageAlt: 'Illustrative botanical infusion and craft beverage on dark emerald marble',
    imageCaption: 'Illustrative beverage concept · Editable drink showcase',
    items: [
      {
        id: 'bev-01',
        slotCode: '01',
        title: 'Beverage Slot 01 (Editable)',
        description:
          'Prepared placeholder for signature house mocktails, botanical infusions, or chilled rooftop refreshers.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'bev-02',
        slotCode: '02',
        title: 'Beverage Slot 02 (Editable)',
        description:
          'Prepared placeholder for specialty espresso pours, cold brews, and crafted cafe beverages.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'bev-03',
        slotCode: '03',
        title: 'Beverage Slot 03 (Editable)',
        description:
          'Prepared placeholder for seasonal coolers and citrus-herb blends suited for evening rooftop dining.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'bev-04',
        slotCode: '04',
        title: 'Beverage Slot 04 (Editable)',
        description:
          'Prepared placeholder for artisanal teas, shakes, or classic cafe refreshments.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts & Finales',
    subtitle: 'Category Layout · Editable Dessert Slots',
    featuredImage: RESTAURANT_IMAGES.aboutTable,
    imageAlt: 'Illustrative fine dining table setting for evening dessert service',
    imageCaption: 'Illustrative dining concept · Editable dessert showcase',
    items: [
      {
        id: 'des-01',
        slotCode: '01',
        title: 'Dessert Slot 01 (Editable)',
        description:
          'Prepared placeholder for signature plated fusion desserts — replace with confirmed patisserie or warm dessert offerings.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'des-02',
        slotCode: '02',
        title: 'Dessert Slot 02 (Editable)',
        description:
          'Prepared placeholder for classic cafe sweets and family-friendly dessert favorites.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'des-03',
        slotCode: '03',
        title: 'Dessert Slot 03 (Editable)',
        description:
          'Prepared placeholder for late-evening sweets available for dine-in and takeaway until 11:00 PM.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
      {
        id: 'des-04',
        slotCode: '04',
        title: 'Dessert Slot 04 (Editable)',
        description:
          'Prepared placeholder for seasonal dessert creations and celebratory table platters.',
        priceLabel: '₹ — Editable',
        note: 'Placeholder · Ready for Menu Update',
        isPlaceholder: true,
      },
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Culinary Plates' | 'Rooftop & Ambience' | 'Beverages';
  caption: string;
  image: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Twilight Rooftop Terrace',
    category: 'Rooftop & Ambience',
    caption: 'Illustrative photography · Open-air rooftop seating ambience',
    image: RESTAURANT_IMAGES.heroRooftop,
    aspectClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-2',
    title: 'Fusion Small Plates',
    category: 'Culinary Plates',
    caption: 'Illustrative photography · Modern fusion culinary presentation',
    image: RESTAURANT_IMAGES.menuAppetizer,
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-3',
    title: 'Evening Table Setting',
    category: 'Rooftop & Ambience',
    caption: 'Illustrative photography · Warm table setting for intimate & group dining',
    image: RESTAURANT_IMAGES.aboutTable,
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-4',
    title: 'Signature Entree Plating',
    category: 'Culinary Plates',
    caption: 'Illustrative photography · Artisanal stoneware dish presentation',
    image: RESTAURANT_IMAGES.menuEntree,
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-5',
    title: 'Botanical Craft Pour',
    category: 'Beverages',
    caption: 'Illustrative photography · Specialty beverage & lounge service',
    image: RESTAURANT_IMAGES.menuBeverage,
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-6',
    title: 'After-Hours Rooftop Lounge',
    category: 'Rooftop & Ambience',
    caption: 'Illustrative photography · Evening dining open until 11:00 PM',
    image: RESTAURANT_IMAGES.rooftopNight,
    aspectClass: 'md:col-span-2 md:row-span-1',
  },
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
