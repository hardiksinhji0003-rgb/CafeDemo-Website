import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';

export type LanguageCode = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishName: string;
  shortCode: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishName: 'English', shortCode: 'EN' },
  { code: 'gu', nativeLabel: 'ગુજરાતી', englishName: 'Gujarati', shortCode: 'GU' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishName: 'Hindi', shortCode: 'HI' },
];

export interface LocalizedMenuItemCopy {
  title: string;
  description: string;
  priceLabel: string;
  note: string;
}

export interface LocalizedMenuCategoryCopy {
  name: string;
  subtitle: string;
  imageCaption: string;
  items: Record<string, LocalizedMenuItemCopy>;
}

export interface TranslationSchema {
  documentTitle: string;
  nav: {
    home: string;
    about: string;
    menu: string;
    gallery: string;
    reviews: string;
    contact: string;
    reserveCta: string;
    languageLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
    callLabel: string;
  };
  hero: {
    kickerCategory: string;
    kickerLocation: string;
    kickerHighlight: string;
    headline: string;
    subhead: string;
    exploreMenu: string;
    reserveTable: string;
    ratingLabel: string;
    reviewsSuffix: string;
    signatureSpaceLabel: string;
    signatureSpaceValue: string;
    avgSpendLabel: string;
    avgSpendValue: string;
    eveningServiceLabel: string;
    eveningServiceValue: string;
    scrollAria: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    description: string;
    pillars: Array<{ index: string; title: string; detail: string }>;
    servicesHeading: string;
    services: string[];
    conveniencesHeading: string;
    conveniences: string[];
    imageCaption: string;
    priceValue: string;
  };
  rooftop: {
    eyebrow: string;
    headline: string;
    description: string;
    requestBtn: string;
    viewLocationBtn: string;
    cardTitle: string;
    terraceTag: string;
    terraceTitle: string;
    terraceDesc: string;
    groupTitle: string;
    groupDesc: string;
    hoursTitle: string;
    hoursDesc: string;
    cardFooterLeft: string;
  };
  menu: {
    eyebrow: string;
    headline: string;
    noticeStrong: string;
    noticeBody: string;
    avgSpendValue: string;
    editableSlotsNote: string;
    categories: Record<string, LocalizedMenuCategoryCopy>;
  };
  gallery: {
    eyebrow: string;
    headline: string;
    subhead: string;
    photographsSuffix: string;
    filters: {
      all: string;
      spaces: string;
      culinary: string;
      beverages: string;
    };
    wideHeading: string;
    wideCountSuffix: string;
    squareHeading: string;
    squareCountSuffix: string;
    items: Record<string, { title: string; caption: string }>;
    closeLightboxAria: string;
    prevImageAria: string;
    nextImageAria: string;
  };
  reviews: {
    eyebrow: string;
    headline: string;
    description: string;
    ratingOutOf: string;
    reviewsCountLabel: string;
    viewProfileBtn: string;
    sliderLabel: string;
    prevAria: string;
    nextAria: string;
    highlights: Array<{
      id: string;
      index: string;
      title: string;
      category: string;
      summary: string;
      verifiedDetail: string;
    }>;
  };
  reservation: {
    eyebrow: string;
    headline: string;
    description: string;
    eveningTitle: string;
    eveningSub: string;
    deskTitle: string;
    demoLabel: string;
    demoNote: string;
    previewTag: string;
    previewHeading: string;
    previewBody: string;
    guestNameLabel: string;
    phoneLabel: string;
    dateTimeLabel: string;
    partySizeLabel: string;
    specialRequestLabel: string;
    callBtnPrefix: string;
    whatsappBtn: string;
    modifyBtn: string;
    formTitle: string;
    formTag: string;
    nameInputLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    dateInputLabel: string;
    timeInputLabel: string;
    guestsInputLabel: string;
    requestInputLabel: string;
    requestPlaceholder: string;
    submitBtn: string;
    footerHint: string;
    guestOptions: string[];
    errors: {
      invalidName: string;
      invalidPhone: string;
      invalidDate: string;
    };
  };
  contact: {
    eyebrow: string;
    headline: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    closingLabel: string;
    closingValue: string;
    callBtnPrefix: string;
    directionsBtn: string;
    whatsappBtn: string;
    mapAmenities: string;
    openMapsBtn: string;
  };
  footer: {
    tagline: string;
    exploreHeading: string;
    locationHeading: string;
    mapsBtn: string;
    rightsReserved: string;
    cityLine: string;
  };
  whatsapp: {
    ariaLabel: string;
    hoverLabel: string;
    greeting: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationSchema> = {
  en: {
    documentTitle:
      'Cafe Pride — Fusion Restaurant & Rooftop Dining in Sargasan, Gandhinagar',
    nav: {
      home: 'Home',
      about: 'About',
      menu: 'Menu',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact',
      reserveCta: 'Reserve a Table',
      languageLabel: 'Language',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      callLabel: 'Call',
    },
    hero: {
      kickerCategory: 'Fusion Restaurant',
      kickerLocation: 'Sargasan, Gandhinagar',
      kickerHighlight: 'Rooftop Seating',
      headline: 'An Elevated Dining Experience',
      subhead:
        'Discover the Art of Fusion Dining at Cafe Pride. Set above The Plutus in Sargasan with open-air rooftop seating, refined ambiance, and warm evening hospitality until 11:00 PM.',
      exploreMenu: 'Explore Our Menu',
      reserveTable: 'Reserve Your Table',
      ratingLabel: 'Google Rating',
      reviewsSuffix: 'Reviews',
      signatureSpaceLabel: 'Signature Space',
      signatureSpaceValue: 'Rooftop Seating',
      avgSpendLabel: 'Average Dining Spend',
      avgSpendValue: '₹600–₹800 per person',
      eveningServiceLabel: 'Evening Service',
      eveningServiceValue: 'Open until 11:00 PM',
      scrollAria: 'Scroll to About Cafe Pride',
    },
    about: {
      eyebrow: 'About Cafe Pride · Sargasan',
      headline: "More Than Dining. It's an Experience.",
      description:
        'Positioned at The Plutus, Sargasan, Gandhinagar above Pantaloons and Croma, Cafe Pride brings a refined modern fusion dining experience to the city. Every visit balances relaxed rooftop comfort with attentive service, welcoming both intimate evenings and lively group gatherings until 11:00 PM.',
      pillars: [
        {
          index: '01',
          title: 'Fusion Restaurant',
          detail:
            'A contemporary culinary approach blending regional warmth with modern global dining sensibility.',
        },
        {
          index: '02',
          title: 'Rooftop Seating',
          detail:
            'Elevated open-air dining at The Plutus, designed for unhurried evenings under the Gandhinagar sky.',
        },
        {
          index: '03',
          title: 'Group Dining & Family-Friendly',
          detail:
            'Spacious table arrangements tailored equally for lively group celebrations and comfortable family meals good for kids.',
        },
        {
          index: '04',
          title: 'Comfortable Atmosphere',
          detail:
            'Thoughtful hospitality supported by free parking, free street parking, and seamless NFC mobile payments.',
        },
      ],
      servicesHeading: 'Dining & Order Services',
      services: [
        'Dine-in',
        'Kerbside Pickup',
        'Delivery',
        'Takeaway',
        'No-contact Delivery',
      ],
      conveniencesHeading: 'Guest Conveniences',
      conveniences: [
        'Rooftop Seating',
        'Group Dining',
        'Good for Kids',
        'Free Parking',
        'Free Street Parking',
        'NFC Mobile Payments',
      ],
      imageCaption: 'Cafe Pride Dining Hall · Sargasan',
      priceValue: '₹600–₹800 per person',
    },
    rooftop: {
      eyebrow: 'Special Highlight · Rooftop Seating',
      headline: 'Your Perfect Spot Above the Ordinary.',
      description:
        "Elevated above Pantaloons and Croma at The Plutus in Sargasan, Cafe Pride's rooftop seating transforms everyday dining into an open-air evening ritual—crafted for relaxed conversations, group celebrations, and family dinners until 11:00 PM.",
      requestBtn: 'Request Rooftop Table',
      viewLocationBtn: 'View Location',
      cardTitle: 'Rooftop Highlights',
      terraceTag: 'Open-Air Terrace',
      terraceTitle: 'Evening Seating at The Plutus',
      terraceDesc:
        'Warmly lit outdoor dining ambiance welcoming guests until 11:00 PM.',
      groupTitle: 'Group & Family Seating',
      groupDesc:
        'Welcoming layout suitable for group dining and family evenings good for kids.',
      hoursTitle: 'Evenings Until 11:00 PM',
      hoursDesc:
        'Dine-in rooftop service available through late evening, with free parking downstairs at The Plutus.',
      cardFooterLeft: 'Cafe Pride · Rooftop Seating',
    },
    menu: {
      eyebrow: 'Culinary Showcase · Editable Structure',
      headline: 'Curated Fusion Menu Architecture',
      noticeStrong: 'Menu Preview Template:',
      noticeBody:
        "Featuring Cafe Pride's dish photography paired with editable title and price placeholders until final menu confirmation. Verified average spend:",
      avgSpendValue: '₹600–₹800 per person',
      editableSlotsNote: '4 Editable Slots · Dine-in & Takeaway',
      categories: {
        starters: {
          name: 'Small Plates & Starters',
          subtitle: 'Category Layout · Editable Culinary Slots',
          imageCaption: 'Cafe Pride Kitchen · Crispy Glazed Platter Showcase',
          items: {
            'starter-01': {
              title: 'Starter Dish Slot 01 (Editable)',
              description:
                'Prepared placeholder for the grilled trio platter pictured here — insert confirmed dish name, marinade notes, and portion details.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'starter-02': {
              title: 'Starter Dish Slot 02 (Editable)',
              description:
                'Prepared placeholder for the wok-tossed crispy vegetable dish shown — replace with confirmed dish title and spice level.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'starter-03': {
              title: 'Starter Dish Slot 03 (Editable)',
              description:
                'Prepared placeholder for the glazed cottage cheese appetizer shown — update with confirmed dish name and sauce description.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'starter-04': {
              title: 'Starter Dish Slot 04 (Editable)',
              description:
                'Prepared placeholder for the Mediterranean-style mezze & dip pairing shown — customize with confirmed ingredients and pricing.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
          },
        },
        mains: {
          name: 'Fusion Mains & Platters',
          subtitle: 'Category Layout · Editable Culinary Slots',
          imageCaption: 'Cafe Pride Dining Hall · Main Course Table Service',
          items: {
            'main-01': {
              title: 'Main Course Slot 01 (Editable)',
              description:
                'Prepared placeholder for the gourmet penne pasta dish pictured — update with confirmed sauce style, toppings, and price.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'main-02': {
              title: 'Main Course Slot 02 (Editable)',
              description:
                'Prepared placeholder for the signature artisanal pizza shown — replace with confirmed crust size, toppings, and price.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'main-03': {
              title: 'Main Course Slot 03 (Editable)',
              description:
                'Prepared placeholder for the classic cheese pizza pictured — customize with confirmed house name and price.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'main-04': {
              title: 'Main Course Slot 04 (Editable)',
              description:
                'Prepared placeholder for the full sharing platter shown — ideal for group dining and rooftop gatherings.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
          },
        },
        beverages: {
          name: 'Beverages & Quick Bites',
          subtitle: 'Category Layout · Editable Beverage & Bite Slots',
          imageCaption: 'Cafe Pride Lounge · Evening Refreshments & Service',
          items: {
            'bev-01': {
              title: 'Beverage Slot 01 (Editable)',
              description:
                'Prepared placeholder for Cafe Pride’s signature layered mocktails shown — insert confirmed drink names and pricing.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'bev-02': {
              title: 'Cafe Bite Slot 02 (Editable)',
              description:
                'Prepared placeholder for the artisan stuffed wrap and dip pictured — update with filling options and price.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'bev-03': {
              title: 'Sharing Bite Slot 03 (Editable)',
              description:
                'Prepared placeholder for crisp flatbread strips & dip pairings shown — tailored for relaxed evening tables.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'bev-04': {
              title: 'Beverage Slot 04 (Editable)',
              description:
                'Prepared placeholder for specialty coffees, coolers, or mocktail pairings served until 11:00 PM.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
          },
        },
        desserts: {
          name: 'Desserts & Finales',
          subtitle: 'Category Layout · Editable Dessert Slots',
          imageCaption: 'Cafe Pride Dining Hall · Evening Dessert Service',
          items: {
            'des-01': {
              title: 'Dessert Slot 01 (Editable)',
              description:
                'Prepared placeholder for the pistachio-garnished dessert spheres shown on a speckled plate — add confirmed dessert name and price.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'des-02': {
              title: 'Dessert Slot 02 (Editable)',
              description:
                'Prepared placeholder for warm sweets and patisserie favorites suited for family and group dining.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'des-03': {
              title: 'Dessert Slot 03 (Editable)',
              description:
                'Prepared placeholder for chilled desserts available for dine-in, takeaway, or delivery until 11:00 PM.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
            'des-04': {
              title: 'Dessert Slot 04 (Editable)',
              description:
                'Prepared placeholder for celebratory table desserts and after-dinner pairings.',
              priceLabel: '₹ — Editable',
              note: 'Placeholder · Ready for Menu Update',
            },
          },
        },
      },
    },
    gallery: {
      eyebrow: 'Cafe Pride Visual Gallery',
      headline: 'Inside the Space & Kitchen',
      subhead:
        "Explore Cafe Pride's dining rooms, rooftop evening atmosphere, fusion culinary plates, and signature beverages at The Plutus, Sargasan.",
      photographsSuffix: 'Photographs',
      filters: {
        all: 'All',
        spaces: 'Spaces & Ambience',
        culinary: 'Culinary Plates',
        beverages: 'Beverages & Sweets',
      },
      wideHeading: 'Featured Architectural & Culinary Views',
      wideCountSuffix: 'Views',
      squareHeading: 'Culinary Dishes, Mocktails & Table Highlights',
      squareCountSuffix: 'Photos',
      items: {
        'gal-wide-1': {
          title: 'Main Dining Room & Linear Ceiling',
          caption:
            'Cafe Pride · Warm architectural ceiling lighting and curved terracotta seating',
        },
        'gal-wide-2': {
          title: 'Crispy Glazed Fusion Platter',
          caption:
            'Cafe Pride · Wok-glazed bites finished with sesame, scallions, and cherry tomatoes',
        },
        'gal-wide-3': {
          title: 'Panoramic Evening Lounge',
          caption:
            'Cafe Pride · Open dining floor overlooking twilight windows at The Plutus',
        },
        'gal-wide-4': {
          title: 'Grand Hall & Wall Relief',
          caption:
            'Cafe Pride · Spacious group dining arrangement with sculpted feature wall',
        },
        'gal-wide-5': {
          title: 'Brass-Trimmed Table Gallery',
          caption:
            'Cafe Pride · Crisp glassware, folded burgundy linens, and fresh floral vases',
        },
        'gal-sq-1': {
          title: 'Rooftop Evening Florals',
          caption:
            'Cafe Pride · Open-air rooftop tables illuminated for evening dining',
        },
        'gal-sq-2': {
          title: 'Signature Layered Mocktails',
          caption: 'Cafe Pride · Vibrant layered refreshments served chilled',
        },
        'gal-sq-3': {
          title: 'Tandoori Starter Trio',
          caption:
            'Cafe Pride · Three-style grilled appetizers with mint chutney',
        },
        'gal-sq-4': {
          title: 'Artisanal Penne Pasta',
          caption:
            'Cafe Pride · Herb-tossed penne with olives and cherry tomatoes',
        },
        'gal-sq-5': {
          title: 'Gourmet Garden Pizza',
          caption:
            'Cafe Pride · Stone-baked vegetable and olive pizza on wooden board',
        },
        'gal-sq-6': {
          title: 'Wok-Tossed Chili Greens',
          caption:
            'Cafe Pride · Crispy wok vegetables glazed with sesame and scallions',
        },
        'gal-sq-7': {
          title: 'Glazed Paneer Presentation',
          caption:
            'Cafe Pride · Seared paneer medallions over spiced reduction',
        },
        'gal-sq-8': {
          title: 'Mediterranean Sharing Platter',
          caption:
            'Cafe Pride · House dips, crisps, falafel bites, and herb salad',
        },
        'gal-sq-9': {
          title: 'Pistachio Dessert Spheres',
          caption:
            'Cafe Pride · Rich chocolate-dusted spheres plated with pistachio',
        },
        'gal-sq-10': {
          title: 'Stuffed Artisan Wrap',
          caption:
            'Cafe Pride · Folded warm wrap plated with creamy dipping sauce',
        },
        'gal-sq-11': {
          title: 'Classic Cheese Board Pizza',
          caption:
            'Cafe Pride · Served hot on dark hardwood peel with table seasonings',
        },
        'gal-sq-12': {
          title: 'Hummus & Herb Tabbouleh',
          caption: 'Cafe Pride · Freshly plated mezze bowl detail',
        },
        'gal-sq-13': {
          title: 'Crisp Lavash & Dips',
          caption: 'Cafe Pride · Hand-cut lavash ribbons with trio dips',
        },
        'gal-sq-14': {
          title: 'Intimate Four-Seat Table',
          caption:
            'Cafe Pride · Comfortable dining seating arranged for small groups',
        },
        'gal-sq-15': {
          title: 'Hospitality Table Bouquet',
          caption: 'Cafe Pride · Fresh floral welcome in the main dining hall',
        },
      },
      closeLightboxAria: 'Close lightbox',
      prevImageAria: 'Previous image',
      nextImageAria: 'Next image',
    },
    reviews: {
      eyebrow: 'Verified Guest Standing',
      headline: 'Recognized Across Sargasan & Gandhinagar',
      description:
        "Every highlight below reflects Cafe Pride's verified Google Business Profile standing and guest-loved dining features—never fabricated quotes. Read authentic guest feedback directly on Google Maps.",
      ratingOutOf: '/ 5 Google Rating',
      reviewsCountLabel: '114 Google Reviews',
      viewProfileBtn: 'View Google Profile',
      sliderLabel: 'Verified Profile Highlights',
      prevAria: 'Previous highlight',
      nextAria: 'Next highlight',
      highlights: [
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
      ],
    },
    reservation: {
      eyebrow: 'Table Inquiry · Demonstration Interface',
      headline: 'Reserve Your Evening at Cafe Pride',
      description:
        'Planning an intimate rooftop dinner, family outing, or group dining gathering in Sargasan? Prepare your table inquiry below or speak directly with our team at Cafe Pride.',
      eveningTitle: 'Evening Dining Until 11:00 PM',
      eveningSub: 'Rooftop Seating · Group Dining · Good for Kids',
      deskTitle: 'Direct Reservations Desk',
      demoLabel: 'Presentation Demo Notice:',
      demoNote:
        'This online form demonstrates the interactive booking experience and is not connected to a live reservation backend. Please call 090332 46071 to finalize your booking directly.',
      previewTag: 'Demo Submission Preview · Not Confirmed Online',
      previewHeading: 'Please Call to Confirm Your Table',
      previewBody:
        'This website is a presentation demonstration and is not linked to an automated booking system. No reservation has been confirmed yet—kindly contact Cafe Pride directly using the options below.',
      guestNameLabel: 'Guest Name',
      phoneLabel: 'Phone Number',
      dateTimeLabel: 'Date & Preferred Time',
      partySizeLabel: 'Party Size',
      specialRequestLabel: 'Special Request',
      callBtnPrefix: 'Call',
      whatsappBtn: 'Send via WhatsApp',
      modifyBtn: 'Modify Reservation Details',
      formTitle: 'Table Request Details',
      formTag: 'Rooftop & Indoor',
      nameInputLabel: 'Customer Name',
      namePlaceholder: 'Your full name',
      phoneInputLabel: 'Phone Number',
      phonePlaceholder: 'e.g. 98765 43210',
      dateInputLabel: 'Date',
      timeInputLabel: 'Preferred Time',
      guestsInputLabel: 'Number of Guests',
      requestInputLabel: 'Special Request (Optional)',
      requestPlaceholder:
        'Rooftop seating preference, family table, or group dining occasion...',
      submitBtn: 'Request a Reservation',
      footerHint: 'Open until 11:00 PM · Free Parking',
      guestOptions: [
        '2 Guests',
        '3 Guests',
        '4 Guests',
        '5 Guests',
        '6 Guests',
        '8+ Guests (Group Dining)',
      ],
      errors: {
        invalidName: 'Please enter your full name.',
        invalidPhone: 'Please enter a valid 10-digit phone number.',
        invalidDate: 'Please choose a preferred dining date.',
      },
    },
    contact: {
      eyebrow: 'Visit & Connect',
      headline: 'Find Cafe Pride in Sargasan',
      addressLabel: 'Restaurant Address',
      addressValue:
        'The Plutus, Opp. Ashka Hospital, Above Pantaloons and Croma, Sargasan, Gandhinagar, Gujarat 382419, India.',
      phoneLabel: 'Phone',
      closingLabel: 'Closing Time',
      closingValue: 'Open until 11:00 PM',
      callBtnPrefix: 'Call',
      directionsBtn: 'Get Directions',
      whatsappBtn: 'Contact on WhatsApp',
      mapAmenities: 'Free Parking · Free Street Parking · NFC Mobile Payments',
      openMapsBtn: 'Open in Google Maps',
    },
    footer: {
      tagline:
        'Fusion Restaurant featuring rooftop seating in Sargasan, Gandhinagar. Open until 11:00 PM.',
      exploreHeading: 'Explore',
      locationHeading: 'Location & Contact',
      mapsBtn: 'Google Maps',
      rightsReserved: 'All rights reserved.',
      cityLine: 'Sargasan, Gandhinagar · Gujarat 382419',
    },
    whatsapp: {
      ariaLabel: 'Chat with Cafe Pride on WhatsApp',
      hoverLabel: 'Chat on WhatsApp',
      greeting:
        'Hello Cafe Pride, I would like to inquire about table reservations and dining details.',
    },
  },

  gu: {
    documentTitle:
      'Cafe Pride — સરગાસણ, ગાંધીનગરમાં ફ્યુઝન રેસ્ટોરન્ટ અને રૂફટોપ ડાઇનિંગ',
    nav: {
      home: 'હોમ',
      about: 'અમારા વિશે',
      menu: 'મેનુ',
      gallery: 'ગેલેરી',
      reviews: 'રિવ્યૂઝ',
      contact: 'સંપર્ક',
      reserveCta: 'ટેબલ બુક કરો',
      languageLabel: 'ભાષા',
      openMenuAria: 'નેવિગેશન મેનુ ખોલો',
      closeMenuAria: 'નેવિગેશન મેનુ બંધ કરો',
      callLabel: 'કૉલ કરો',
    },
    hero: {
      kickerCategory: 'ફ્યુઝન રેસ્ટોરન્ટ',
      kickerLocation: 'સરગાસણ, ગાંધીનગર',
      kickerHighlight: 'રૂફટોપ સીટિંગ',
      headline: 'એક ભવ્ય ડાઇનિંગ અનુભવ',
      subhead:
        'Cafe Pride ખાતે ફ્યુઝન ડાઇનિંગની કલાનો અનુભવ કરો. સરગાસણના The Plutus ખાતે ઓપન-એર રૂફટોપ સીટિંગ, ઉત્કૃષ્ટ વાતાવરણ અને રાત્રે 11:00 PM સુધી ઉષ્માભરી આતિથ્ય સેવા સાથે.',
      exploreMenu: 'અમારું મેનુ જુઓ',
      reserveTable: 'તમારું ટેબલ બુક કરો',
      ratingLabel: 'Google રેટિંગ',
      reviewsSuffix: 'રિવ્યૂઝ',
      signatureSpaceLabel: 'વિશેષ આકર્ષણ',
      signatureSpaceValue: 'રૂફટોપ સીટિંગ',
      avgSpendLabel: 'સરેરાશ ખર્ચ',
      avgSpendValue: '₹600–₹800 પ્રતિ વ્યક્તિ',
      eveningServiceLabel: 'સાંજની સેવા',
      eveningServiceValue: 'રાત્રે 11:00 PM સુધી ખુલ્લું',
      scrollAria: 'Cafe Pride વિશે વધુ વાંચવા નીચે જાઓ',
    },
    about: {
      eyebrow: 'Cafe Pride વિશે · સરગાસણ',
      headline: 'માત્ર ભોજન નહીં, એક યાદગાર અનુભવ.',
      description:
        'સરગાસણ, ગાંધીનગરમાં The Plutus ખાતે Pantaloons અને Croma ની ઉપર આવેલું Cafe Pride શહેરમાં આધુનિક ફ્યુઝન ડાઇનિંગનો શ્રેષ્ઠ અનુભવ આપે છે. અહીંની દરેક મુલાકાત રૂફટોપ આરામ અને કાળજીપૂર્વકની સેવાનું સંતુલન રજૂ કરે છે—રાત્રે 11:00 PM સુધી પરિવાર અને મિત્રો સાથેના ખાસ અવસરો માટે આદર્શ.',
      pillars: [
        {
          index: '01',
          title: 'ફ્યુઝન રેસ્ટોરન્ટ',
          detail:
            'આધુનિક વૈશ્વિક સ્વાદ અને સ્થાનિક ઉષ્માના સંગમ સાથેની સમકાલીન રસોઈ શૈલી.',
        },
        {
          index: '02',
          title: 'રૂફટોપ સીટિંગ',
          detail:
            'The Plutus ના ઊંચાઈવાળા ઓપન-એર રૂફટોપ પર ગાંધીનગરની ખુલ્લી હવા નીચે શાંત સાંજનું ભોજન.',
        },
        {
          index: '03',
          title: 'ગ્રુપ ડાઇનિંગ અને ફેમિલી-ફ્રેન્ડલી',
          detail:
            'મિત્રોના ગ્રુપ સેલિબ્રેશન અને બાળકો સહિતના પરિવાર માટે આરામદાયક વિશાળ બેઠક વ્યવસ્થા.',
        },
        {
          index: '04',
          title: 'આરામદાયક વાતાવરણ',
          detail:
            'ફ્રી પાર્કિંગ, ફ્રી સ્ટ્રીટ પાર્કિંગ અને ઝડપી NFC મોબાઇલ પેમેન્ટ સુવિધા સાથેની ઉમદા મહેમાનગતિ.',
        },
      ],
      servicesHeading: 'ડાઇનિંગ અને ઓર્ડર સેવાઓ',
      services: [
        'ડાઇન-ઇન',
        'કર્બસાઇડ પિકઅપ',
        'ડિલિવરી',
        'ટેકઅવે',
        'નો-કોન્ટેક્ટ ડિલિવરી',
      ],
      conveniencesHeading: 'મહેમાન સુવિધાઓ',
      conveniences: [
        'રૂફટોપ સીટિંગ',
        'ગ્રુપ ડાઇનિંગ',
        'બાળકો માટે અનુકૂળ',
        'ફ્રી પાર્કિંગ',
        'ફ્રી સ્ટ્રીટ પાર્કિંગ',
        'NFC મોબાઇલ પેમેન્ટ્સ',
      ],
      imageCaption: 'Cafe Pride ડાઇનિંગ હૉલ · સરગાસણ',
      priceValue: '₹600–₹800 પ્રતિ વ્યક્તિ',
    },
    rooftop: {
      eyebrow: 'વિશેષ આકર્ષણ · રૂફટોપ સીટિંગ',
      headline: 'સામાન્યથી ઉપર, તમારું પરફેક્ટ સ્થળ.',
      description:
        'સરગાસણના The Plutus માં Pantaloons અને Croma ની ઉપર આવેલું Cafe Pride નું રૂફટોપ સીટિંગ રોજિંદા ભોજનને ખુલ્લા આકાશ નીચેની સુંદર સાંજમાં બદલી નાખે છે—રાત્રે 11:00 PM સુધી નિરાંતની વાતો, ગ્રુપ સેલિબ્રેશન અને ફેમિલી ડિનર માટે શ્રેષ્ઠ.',
      requestBtn: 'રૂફટોપ ટેબલની વિનંતી કરો',
      viewLocationBtn: 'સ્થાન જુઓ',
      cardTitle: 'રૂફટોપ વિશેષતાઓ',
      terraceTag: 'ઓપન-એર ટેરેસ',
      terraceTitle: 'The Plutus ખાતે સાંજની બેઠક',
      terraceDesc:
        'રાત્રે 11:00 PM સુધી મહેમાનો માટે ગરમાગરમ રોશની સાથેનું આઉટડોર ડાઇનિંગ વાતાવરણ.',
      groupTitle: 'ગ્રુપ અને ફેમિલી સીટિંગ',
      groupDesc:
        'ગ્રુપ ડાઇનિંગ અને બાળકો સાથેના પરિવારની સાંજ માટે અનુકૂળ અને સ્વાગતપૂર્ણ વ્યવસ્થા.',
      hoursTitle: 'રાત્રે 11:00 PM સુધી ખુલ્લું',
      hoursDesc:
        'મોડી સાંજ સુધી રૂફટોપ ડાઇન-ઇન સેવા ઉપલબ્ધ, નીચે The Plutus ખાતે ફ્રી પાર્કિંગની સુવિધા સાથે.',
      cardFooterLeft: 'Cafe Pride · રૂફટોપ સીટિંગ',
    },
    menu: {
      eyebrow: 'રસોઈ પ્રદર્શન · સંપાદનયોગ્ય માળખું',
      headline: 'ક્યુરેટેડ ફ્યુઝન મેનુ વ્યવસ્થા',
      noticeStrong: 'મેનુ પ્રિવ્યૂ ટેમ્પલેટ:',
      noticeBody:
        'અંતિમ મેનુની પુષ્ટિ થાય ત્યાં સુધી Cafe Pride ની વાનગીઓના ફોટોગ્રાફ્સ સાથે સંપાદનયોગ્ય નામ અને કિંમતના પ્લેસહોલ્ડર્સ દર્શાવેલ છે. સરેરાશ ખર્ચ:',
      avgSpendValue: '₹600–₹800 પ્રતિ વ્યક્તિ',
      editableSlotsNote: '4 સંપાદનયોગ્ય સ્લોટ · ડાઇન-ઇન અને ટેકઅવે',
      categories: {
        starters: {
          name: 'સ્મોલ પ્લેટ્સ અને સ્ટાર્ટર્સ',
          subtitle: 'કેટેગરી લેઆઉટ · સંપાદનયોગ્ય વાનગી સ્લોટ્સ',
          imageCaption: 'Cafe Pride કિચન · ક્રિસ્પી ગ્લેઝ્ડ પ્લેટર',
          items: {
            'starter-01': {
              title: 'સ્ટાર્ટર વાનગી સ્લોટ 01 (સંપાદનયોગ્ય)',
              description:
                'અહીં દર્શાવેલ ગ્રિલ્ડ ટ્રાયો પ્લેટર માટેનો પ્લેસહોલ્ડર — અંતિમ વાનગીનું નામ, મસાલાની વિગત અને પોર્શન સાઇઝ ઉમેરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'starter-02': {
              title: 'સ્ટાર્ટર વાનગી સ્લોટ 02 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ ક્રિસ્પી વોક-ટોસ્ડ વેજિટેબલ વાનગી માટેનો પ્લેસહોલ્ડર — કન્ફર્મ નામ અને સ્વાદની વિગતથી બદલો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'starter-03': {
              title: 'સ્ટાર્ટર વાનગી સ્લોટ 03 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ ગ્લેઝ્ડ પનીર એપેટાઇઝર માટેનો પ્લેસહોલ્ડર — પુષ્ટિ થયેલ વાનગીના નામ અને સોસની વિગત સાથે અપડેટ કરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'starter-04': {
              title: 'સ્ટાર્ટર વાનગી સ્લોટ 04 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ મેડિટેરેનિયન શૈલીના મેઝે અને ડિપ કોમ્બિનેશન માટેનો પ્લેસહોલ્ડર — ઘટકો અને કિંમત ઉમેરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
          },
        },
        mains: {
          name: 'ફ્યુઝન મેઇન્સ અને પ્લેટર્સ',
          subtitle: 'કેટેગરી લેઆઉટ · સંપાદનયોગ્ય વાનગી સ્લોટ્સ',
          imageCaption: 'Cafe Pride ડાઇનિંગ હૉલ · મેઇન કોર્સ ટેબલ સેવા',
          items: {
            'main-01': {
              title: 'મેઇન કોર્સ સ્લોટ 01 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ ગોર્મેટ પેને પાસ્તા વાનગી માટેનો પ્લેસહોલ્ડર — સોસ, ટોપિંગ્સ અને કિંમત સાથે અપડેટ કરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'main-02': {
              title: 'મેઇન કોર્સ સ્લોટ 02 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ આર્ટિસનલ પિઝા માટેનો પ્લેસહોલ્ડર — ક્રસ્ટ સાઇઝ, ટોપિંગ્સ અને કિંમત ઉમેરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'main-03': {
              title: 'મેઇન કોર્સ સ્લોટ 03 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ ક્લાસિક ચીઝ પિઝા માટેનો પ્લેસહોલ્ડર — રેસ્ટોરન્ટના સત્તાવાર નામ અને કિંમતથી કસ્ટમાઇઝ કરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'main-04': {
              title: 'મેઇન કોર્સ સ્લોટ 04 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ શેરિંગ પ્લેટર માટેનો પ્લેસહોલ્ડર — ગ્રુપ ડાઇનિંગ અને રૂફટોપ મેળાવડા માટે ઉત્તમ.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
          },
        },
        beverages: {
          name: 'બેવરેજિસ અને ક્વિક બાઇટ્સ',
          subtitle: 'કેટેગરી લેઆઉટ · સંપાદનયોગ્ય પીણાં સ્લોટ્સ',
          imageCaption: 'Cafe Pride લાઉન્જ · સાંજના રિફ્રેશમેન્ટ્સ અને સેવા',
          items: {
            'bev-01': {
              title: 'બેવરેજ સ્લોટ 01 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ Cafe Pride ના સિગ્નેચર લેયર્ડ મોકટેલ્સ માટેનો પ્લેસહોલ્ડર — પીણાંના નામ અને કિંમત ઉમેરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'bev-02': {
              title: 'કાફે બાઇટ સ્લોટ 02 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ સ્ટફ્ડ રેપ અને ડિપ માટેનો પ્લેસહોલ્ડર — ફિલિંગ વિકલ્પો અને કિંમત સાથે અપડેટ કરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'bev-03': {
              title: 'શેરિંગ બાઇટ સ્લોટ 03 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ ક્રિસ્પ લવાશ અને ડિપ જોડી માટેનો પ્લેસહોલ્ડર — સાંજના હળવા નાસ્તા માટે અનુકૂળ.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'bev-04': {
              title: 'બેવરેજ સ્લોટ 04 (સંપાદનયોગ્ય)',
              description:
                'રાત્રે 11:00 PM સુધી પીરસાતી સ્પેશિયાલિટી કોફી, કૂલર્સ અથવા મોકટેલ માટેનો પ્લેસહોલ્ડર.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
          },
        },
        desserts: {
          name: 'ડેઝર્ટ્સ અને મીઠાઈ',
          subtitle: 'કેટેગરી લેઆઉટ · સંપાદનયોગ્ય ડેઝર્ટ સ્લોટ્સ',
          imageCaption: 'Cafe Pride ડાઇનિંગ હૉલ · સાંજની ડેઝર્ટ સેવા',
          items: {
            'des-01': {
              title: 'ડેઝર્ટ સ્લોટ 01 (સંપાદનયોગ્ય)',
              description:
                'દર્શાવેલ પિસ્તા ગાર્નિશ કરેલ ડેઝર્ટ માટેનો પ્લેસહોલ્ડર — સત્તાવાર નામ અને કિંમત ઉમેરો.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'des-02': {
              title: 'ડેઝર્ટ સ્લોટ 02 (સંપાદનયોગ્ય)',
              description:
                'પરિવાર અને ગ્રુપ ડાઇનિંગ માટે ગરમ મીઠાઈ અને પેટીસરી વિકલ્પો માટેનો પ્લેસહોલ્ડર.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'des-03': {
              title: 'ડેઝર્ટ સ્લોટ 03 (સંપાદનયોગ્ય)',
              description:
                'રાત્રે 11:00 PM સુધી ડાઇન-ઇન, ટેકઅવે અથવા ડિલિવરી માટે ઉપલબ્ધ ચિલ્ડ ડેઝર્ટ્સ માટેનો પ્લેસહોલ્ડર.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
            'des-04': {
              title: 'ડેઝર્ટ સ્લોટ 04 (સંપાદનયોગ્ય)',
              description:
                'ખાસ પ્રસંગો માટે ટેબલ ડેઝર્ટ્સ અને ડિનર પછીના મીઠા વિકલ્પો માટેનો પ્લેસહોલ્ડર.',
              priceLabel: '₹ — સંપાદનયોગ્ય',
              note: 'પ્લેસહોલ્ડર · મેનુ અપડેટ માટે તૈયાર',
            },
          },
        },
      },
    },
    gallery: {
      eyebrow: 'Cafe Pride વિઝ્યુઅલ ગેલેરી',
      headline: 'રેસ્ટોરન્ટ અને રસોડાની ઝલક',
      subhead:
        'સરગાસણના The Plutus ખાતે Cafe Pride ના ડાઇનિંગ રૂમ, રૂફટોપ સાંજનું વાતાવરણ, ફ્યુઝન વાનગીઓ અને સિગ્નેચર પીણાંઓ જુઓ.',
      photographsSuffix: 'તસવીરો',
      filters: {
        all: 'બધું',
        spaces: 'સ્થળ અને વાતાવરણ',
        culinary: 'વાનગીઓ',
        beverages: 'પીણાં અને મીઠાઈ',
      },
      wideHeading: 'મુખ્ય આર્કિટેક્ચર અને રસોઈ દ્રશ્યો',
      wideCountSuffix: 'દ્રશ્યો',
      squareHeading: 'વાનગીઓ, મોકટેલ્સ અને ટેબલ હાઇલાઇટ્સ',
      squareCountSuffix: 'તસવીરો',
      items: {
        'gal-wide-1': {
          title: 'મુખ્ય ડાઇનિંગ રૂમ અને લાઇટિંગ',
          caption: 'Cafe Pride · સુંદર સિલિંગ લાઇટિંગ અને આરામદાયક બેઠક વ્યવસ્થા',
        },
        'gal-wide-2': {
          title: 'ક્રિસ્પી ગ્લેઝ્ડ ફ્યુઝન પ્લેટર',
          caption: 'Cafe Pride · તલ, લીલી ડુંગળી અને ચેરી ટામેટાં સાથે સજાવેલ વાનગી',
        },
        'gal-wide-3': {
          title: 'સાંજનો પેનોરેમિક લાઉન્જ',
          caption: 'Cafe Pride · The Plutus ની બારીઓ પાસે સાંજનું ખુલ્લું ડાઇનિંગ',
        },
        'gal-wide-4': {
          title: 'ગ્રાન્ડ હૉલ અને વૉલ આર્ટ',
          caption: 'Cafe Pride · ગ્રુપ ડાઇનિંગ માટે વિશાળ અને ભવ્ય વ્યવસ્થા',
        },
        'gal-wide-5': {
          title: 'બ્રાસ-ટ્રિમ્ડ ટેબલ સેટિંગ',
          caption: 'Cafe Pride · સુંદર ગ્લાસવેર, બર્ગન્ડી નેપકિન્સ અને તાજા ફૂલો',
        },
        'gal-sq-1': {
          title: 'રૂફટોપ સાંજની સજાવટ',
          caption: 'Cafe Pride · સાંજના ભોજન માટે રોશન ઓપન-એર રૂફટોપ ટેબલ્સ',
        },
        'gal-sq-2': {
          title: 'સિગ્નેચર લેયર્ડ મોકટેલ્સ',
          caption: 'Cafe Pride · ઠંડા અને તાજગીભર્યા રંગીન મોકટેલ્સ',
        },
        'gal-sq-3': {
          title: 'તંદૂરી સ્ટાર્ટર ટ્રાયો',
          caption: 'Cafe Pride · લીલી ચટણી સાથે ત્રણ પ્રકારના ગ્રિલ્ડ સ્ટાર્ટર્સ',
        },
        'gal-sq-4': {
          title: 'આર્ટિસનલ પેને પાસ્તા',
          caption: 'Cafe Pride · ઓલિવ્સ અને હર્બ્સ સાથે સ્વાદિષ્ટ પેને પાસ્તા',
        },
        'gal-sq-5': {
          title: 'ગોર્મેટ ગાર્ડન પિઝા',
          caption: 'Cafe Pride · લાકડાના બોર્ડ પર પીરસેલા શાકભાજી અને ઓલિવ પિઝા',
        },
        'gal-sq-6': {
          title: 'વોક-ટોસ્ડ ચિલી ગ્રીન્સ',
          caption: 'Cafe Pride · તલ અને સ્પ્રિંગ ઓનિયન સાથે ક્રિસ્પી વેજિટેબલ્સ',
        },
        'gal-sq-7': {
          title: 'ગ્લેઝ્ડ પનીર પ્રેઝન્ટેશન',
          caption: 'Cafe Pride · મસાલેદાર સોસ સાથે પનીરની ખાસ રજૂઆત',
        },
        'gal-sq-8': {
          title: 'મેડિટેરેનિયન શેરિંગ પ્લેટર',
          caption: 'Cafe Pride · હાઉસ ડિપ્સ, ક્રિસ્પ્સ અને હર્બ સલાડ સાથેનું પ્લેટર',
        },
        'gal-sq-9': {
          title: 'પિસ્તા ડેઝર્ટ સ્ફિયર્સ',
          caption: 'Cafe Pride · પિસ્તા અને ચોકલેટથી સજાવેલ મીઠાઈ',
        },
        'gal-sq-10': {
          title: 'સ્ટફ્ડ આર્ટિસન રેપ',
          caption: 'Cafe Pride · ક્રીમી ડિપિંગ સોસ સાથે ગરમાગરમ રેપ',
        },
        'gal-sq-11': {
          title: 'ક્લાસિક ચીઝ બોર્ડ પિઝા',
          caption: 'Cafe Pride · ડાર્ક હાર્ડવુડ બોર્ડ પર ગરમાગરમ પિઝા',
        },
        'gal-sq-12': {
          title: 'હમસ અને હર્બ તબૂલે',
          caption: 'Cafe Pride · તાજું તૈયાર કરેલ મેઝે બાઉલ',
        },
        'gal-sq-13': {
          title: 'ક્રિસ્પ લવાશ અને ડિપ્સ',
          caption: 'Cafe Pride · ત્રણ પ્રકારના ડિપ્સ સાથે ક્રિસ્પી લવાશ સ્ટ્રિપ્સ',
        },
        'gal-sq-14': {
          title: 'ફોર-સીટર ડાઇનિંગ ટેબલ',
          caption: 'Cafe Pride · નાના પરિવારો અને મિત્રો માટે આરામદાયક ટેબલ',
        },
        'gal-sq-15': {
          title: 'હોસ્પિટાલિટી ટેબલ બુકે',
          caption: 'Cafe Pride · મુખ્ય ડાઇનિંગ હૉલમાં તાજા ફૂલોનું સ્વાગત',
        },
      },
      closeLightboxAria: 'લાઇટબોક્સ બંધ કરો',
      prevImageAria: 'પાછલી તસવીર',
      nextImageAria: 'આગલી તસવીર',
    },
    reviews: {
      eyebrow: 'ચકાસાયેલ મહેમાન પ્રતિષ્ઠા',
      headline: 'સરગાસણ અને ગાંધીનગરમાં પ્રશંસનીય',
      description:
        'નીચે આપેલ દરેક મુદ્દો Cafe Pride ના ચકાસાયેલ Google બિઝનેસ પ્રોફાઇલ અને મહેમાનો દ્વારા પસંદ કરાયેલ સુવિધાઓ પર આધારિત છે—કોઈ કાલ્પનિક પ્રશંસાપત્રો વિના. Google Maps પર વાસ્તવિક રિવ્યૂઝ વાંચો.',
      ratingOutOf: '/ 5 Google રેટિંગ',
      reviewsCountLabel: '114 Google રિવ્યૂઝ',
      viewProfileBtn: 'Google પ્રોફાઇલ જુઓ',
      sliderLabel: 'ચકાસાયેલ પ્રોફાઇલ હાઇલાઇટ્સ',
      prevAria: 'પાછલી હાઇલાઇટ',
      nextAria: 'આગલી હાઇલાઇટ',
      highlights: [
        {
          id: 'hl-1',
          index: '01',
          title: '4.7-સ્ટાર Google પ્રતિષ્ઠા',
          category: 'ચકાસાયેલ Google બિઝનેસ પ્રોફાઇલ',
          summary:
            '114 Google રિવ્યૂઝમાં 5 માંથી 4.7 સ્ટાર રેટિંગ, જે સરગાસણમાં Cafe Pride ના ફ્યુઝન ભોજન અને આતિથ્ય માટે મહેમાનોનો વિશ્વાસ દર્શાવે છે.',
          verifiedDetail: '4.7 ★ રેટિંગ · 114 Google રિવ્યૂઝ',
        },
        {
          id: 'hl-2',
          index: '02',
          title: 'વિશેષ રૂફટોપ સીટિંગ',
          category: 'ડાઇનિંગ વાતાવરણ',
          summary:
            'The Plutus ની ઉપર આવેલું ઓપન-એર રૂફટોપ સેટિંગ, જે રાત્રે 11:00 PM સુધી નિરાંતની વાતો અને ભોજન માટે આદર્શ છે.',
          verifiedDetail: 'રૂફટોપ સીટિંગ · 11:00 PM સુધી ખુલ્લું',
        },
        {
          id: 'hl-3',
          index: '03',
          title: 'ગ્રુપ અને પરિવાર માટે ઉત્તમ',
          category: 'મહેમાન અનુભવ',
          summary:
            'ગ્રુપ ડાઇનિંગ સેલિબ્રેશન અને બાળકો સહિતના સમગ્ર પરિવાર માટે આરામદાયક અને આવકારદાયક વાતાવરણ.',
          verifiedDetail: 'ગ્રુપ ડાઇનિંગ · બાળકો માટે અનુકૂળ',
        },
        {
          id: 'hl-4',
          index: '04',
          title: 'સુલભ લક્ઝરી મૂલ્ય',
          category: 'કિંમત અને સુવિધા',
          summary:
            'ફ્રી પાર્કિંગ અને NFC મોબાઇલ પેમેન્ટ્સ સાથે ₹600–₹800 પ્રતિ વ્યક્તિના સરેરાશ ખર્ચમાં આધુનિક ફ્યુઝન ડાઇનિંગ.',
          verifiedDetail: '₹600–₹800 પ્રતિ વ્યક્તિ · ફ્રી પાર્કિંગ · NFC પેમેન્ટ',
        },
        {
          id: 'hl-5',
          index: '05',
          title: 'પાંચ લવચીક સેવા વિકલ્પો',
          category: 'સેવા વિકલ્પો',
          summary:
            'ડાઇન-ઇન દ્વારા પૂર્ણ ટેબલ સેવાનો આનંદ લો અથવા કર્બસાઇડ પિકઅપ, ટેકઅવે, ડિલિવરી અને નો-કોન્ટેક્ટ ડિલિવરી દ્વારા ઓર્ડર કરો.',
          verifiedDetail: 'ડાઇન-ઇન · ટેકઅવે · ડિલિવરી · કર્બસાઇડ પિકઅપ',
        },
      ],
    },
    reservation: {
      eyebrow: 'ટેબલ પૂછપરછ · ડેમો ઇન્ટરફેસ',
      headline: 'Cafe Pride ખાતે તમારી સાંજ રિઝર્વ કરો',
      description:
        'સરગાસણમાં રૂફટોપ ડિનર, ફેમિલી આઉટિંગ અથવા ગ્રુપ ડાઇનિંગનું આયોજન કરી રહ્યા છો? નીચે તમારી ટેબલ વિનંતી તૈયાર કરો અથવા સીધો અમારી ટીમનો સંપર્ક કરો.',
      eveningTitle: 'રાત્રે 11:00 PM સુધી સાંજનું ભોજન',
      eveningSub: 'રૂફટોપ સીટિંગ · ગ્રુપ ડાઇનિંગ · બાળકો માટે અનુકૂળ',
      deskTitle: 'સીધો રિઝર્વેશન ડેસ્ક',
      demoLabel: 'પ્રેઝન્ટેશન ડેમો સૂચના:',
      demoNote:
        'આ ઓનલાઇન ફોર્મ ઇન્ટરેક્ટિવ બુકિંગ અનુભવ દર્શાવવા માટે છે અને લાઇવ રિઝર્વેશન સિસ્ટમ સાથે જોડાયેલ નથી. તમારું બુકિંગ કન્ફર્મ કરવા કૃપા કરીને 090332 46071 પર કૉલ કરો.',
      previewTag: 'ડેમો સબમિશન પ્રિવ્યૂ · ઓનલાઇન કન્ફર્મ નથી',
      previewHeading: 'ટેબલ કન્ફર્મ કરવા કૃપા કરીને કૉલ કરો',
      previewBody:
        'આ વેબસાઇટ એક પ્રેઝન્ટેશન ડેમો છે અને સ્વચાલિત બુકિંગ સિસ્ટમ સાથે જોડાયેલ નથી. હજુ સુધી કોઈ રિઝર્વેશન કન્ફર્મ થયું નથી—કૃપા કરીને નીચેના વિકલ્પો દ્વારા Cafe Pride નો સીધો સંપર્ક કરો.',
      guestNameLabel: 'મહેમાનનું નામ',
      phoneLabel: 'ફોન નંબર',
      dateTimeLabel: 'તારીખ અને પસંદગીનો સમય',
      partySizeLabel: 'મહેમાનોની સંખ્યા',
      specialRequestLabel: 'ખાસ વિનંતી',
      callBtnPrefix: 'કૉલ કરો',
      whatsappBtn: 'WhatsApp દ્વારા મોકલો',
      modifyBtn: 'વિગતો બદલો',
      formTitle: 'ટેબલ વિનંતીની વિગતો',
      formTag: 'રૂફટોપ અને ઇન્ડોર',
      nameInputLabel: 'ગ્રાહકનું નામ',
      namePlaceholder: 'તમારું પૂરું નામ',
      phoneInputLabel: 'ફોન નંબર',
      phonePlaceholder: 'દા.ત. 98765 43210',
      dateInputLabel: 'તારીખ',
      timeInputLabel: 'પસંદગીનો સમય',
      guestsInputLabel: 'મહેમાનોની સંખ્યા',
      requestInputLabel: 'ખાસ વિનંતી (વૈકલ્પિક)',
      requestPlaceholder:
        'રૂફટોપ સીટિંગ પસંદગી, ફેમિલી ટેબલ અથવા ગ્રુપ ડાઇનિંગ પ્રસંગ...',
      submitBtn: 'રિઝર્વેશનની વિનંતી કરો',
      footerHint: 'રાત્રે 11:00 PM સુધી ખુલ્લું · ફ્રી પાર્કિંગ',
      guestOptions: [
        '2 મહેમાનો',
        '3 મહેમાનો',
        '4 મહેમાનો',
        '5 મહેમાનો',
        '6 મહેમાનો',
        '8+ મહેમાનો (ગ્રુપ ડાઇનિંગ)',
      ],
      errors: {
        invalidName: 'કૃપા કરીને તમારું પૂરું નામ દાખલ કરો.',
        invalidPhone: 'કૃપા કરીને માન્ય 10-અંકનો ફોન નંબર દાખલ કરો.',
        invalidDate: 'કૃપા કરીને ભોજન માટેની તારીખ પસંદ કરો.',
      },
    },
    contact: {
      eyebrow: 'મુલાકાત અને સંપર્ક',
      headline: 'સરગાસણમાં Cafe Pride શોધો',
      addressLabel: 'રેસ્ટોરન્ટનું સરનામું',
      addressValue:
        'The Plutus, Ashka Hospital ની સામે, Pantaloons અને Croma ની ઉપર, સરગાસણ, ગાંધીનગર, ગુજરાત 382419, ભારત.',
      phoneLabel: 'ફોન',
      closingLabel: 'બંધ થવાનો સમય',
      closingValue: 'રાત્રે 11:00 PM સુધી ખુલ્લું',
      callBtnPrefix: 'કૉલ કરો',
      directionsBtn: 'દિશાઓ મેળવો',
      whatsappBtn: 'WhatsApp પર સંપર્ક કરો',
      mapAmenities: 'ફ્રી પાર્કિંગ · ફ્રી સ્ટ્રીટ પાર્કિંગ · NFC મોબાઇલ પેમેન્ટ્સ',
      openMapsBtn: 'Google Maps માં ખોલો',
    },
    footer: {
      tagline:
        'સરગાસણ, ગાંધીનગરમાં રૂફટોપ સીટિંગ સાથેનું ફ્યુઝન રેસ્ટોરન્ટ. રાત્રે 11:00 PM સુધી ખુલ્લું.',
      exploreHeading: 'અન્વેષણ કરો',
      locationHeading: 'સ્થાન અને સંપર્ક',
      mapsBtn: 'Google Maps',
      rightsReserved: 'સર્વ હક સ્વાધીન.',
      cityLine: 'સરગાસણ, ગાંધીનગર · ગુજરાત 382419',
    },
    whatsapp: {
      ariaLabel: 'WhatsApp પર Cafe Pride સાથે વાત કરો',
      hoverLabel: 'WhatsApp પર ચેટ કરો',
      greeting:
        'નમસ્તે Cafe Pride, હું ટેબલ રિઝર્વેશન અને ડાઇનિંગ વિગતો વિશે પૂછપરછ કરવા માંગુ છું.',
    },
  },

  hi: {
    documentTitle:
      'Cafe Pride — सरगासन, गांधीनगर में फ्यूज़न रेस्टोरेंट और रूफटॉप डाइनिंग',
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      menu: 'मेनू',
      gallery: 'गैलरी',
      reviews: 'समीक्षाएं',
      contact: 'संपर्क',
      reserveCta: 'टेबल बुक करें',
      languageLabel: 'भाषा',
      openMenuAria: 'नेविगेशन मेनू खोलें',
      closeMenuAria: 'नेविगेशन मेनू बंद करें',
      callLabel: 'कॉल करें',
    },
    hero: {
      kickerCategory: 'फ्यूज़न रेस्टोरेंट',
      kickerLocation: 'सरगासन, गांधीनगर',
      kickerHighlight: 'रूफटॉप सीटिंग',
      headline: 'एक भव्य डाइनिंग अनुभव',
      subhead:
        'Cafe Pride में फ्यूज़न डाइनिंग की कला का अनुभव करें। सरगासन स्थित The Plutus में ओपन-एयर रूफटॉप सीटिंग, परिष्कृत माहौल और रात 11:00 PM तक आत्मीय आतिथ्य के साथ।',
      exploreMenu: 'हमारा मेनू देखें',
      reserveTable: 'अपनी टेबल बुक करें',
      ratingLabel: 'Google रेटिंग',
      reviewsSuffix: 'समीक्षाएं',
      signatureSpaceLabel: 'विशेष आकर्षण',
      signatureSpaceValue: 'रूफटॉप सीटिंग',
      avgSpendLabel: 'औसत खर्च',
      avgSpendValue: '₹600–₹800 प्रति व्यक्ति',
      eveningServiceLabel: 'शाम की सेवा',
      eveningServiceValue: 'रात 11:00 PM तक खुला',
      scrollAria: 'Cafe Pride के बारे में पढ़ने के लिए नीचे स्क्रॉल करें',
    },
    about: {
      eyebrow: 'Cafe Pride के बारे में · सरगासन',
      headline: 'सिर्फ भोजन नहीं, यह एक अनुभव है।',
      description:
        'सरगासन, गांधीनगर में The Plutus पर Pantaloons और Croma के ऊपर स्थित, Cafe Pride शहर में आधुनिक फ्यूज़न डाइनिंग का एक परिष्कृत अनुभव लाता है। हर मुलाकात रूफटॉप आराम और सजग सेवा का संतुलन पेश करती है—रात 11:00 PM तक अंतरंग शामों और ग्रुप डाइनिंग दोनों के लिए उपयुक्त।',
      pillars: [
        {
          index: '01',
          title: 'फ्यूज़न रेस्टोरेंट',
          detail:
            'आधुनिक वैश्विक स्वाद और पारंपरिक आत्मीयता के संगम के साथ समकालीन पाक कला।',
        },
        {
          index: '02',
          title: 'रूफटॉप सीटिंग',
          detail:
            'The Plutus के खुले आकाश के नीचे गांधीनगर की शांत शामों में सुकून भरे भोजन का आनंद।',
        },
        {
          index: '03',
          title: 'ग्रुप डाइनिंग और परिवार के अनुकूल',
          detail:
            'समूह उत्सवों और बच्चों सहित परिवारों के आरामदायक भोजन के लिए विशाल और सुविधाजनक बैठक व्यवस्था।',
        },
        {
          index: '04',
          title: 'आरामदायक वातावरण',
          detail:
            'फ्री पार्किंग, फ्री स्ट्रीट पार्किंग और सहज NFC मोबाइल पेमेंट्स द्वारा समर्थित उत्कृष्ट आतिथ्य।',
        },
      ],
      servicesHeading: 'डाइनिंग और ऑर्डर सेवाएं',
      services: [
        'डाइन-इन',
        'कर्बसाइड पिकअप',
        'डिलीवरी',
        'टेकअवे',
        'नो-कॉन्टैक्ट डिलीवरी',
      ],
      conveniencesHeading: 'अतिथि सुविधाएं',
      conveniences: [
        'रूफटॉप सीटिंग',
        'ग्रुप डाइनिंग',
        'बच्चों के लिए उपयुक्त',
        'फ्री पार्किंग',
        'फ्री स्ट्रीट पार्किंग',
        'NFC मोबाइल पेमेंट्स',
      ],
      imageCaption: 'Cafe Pride डाइनिंग हॉल · सरगासन',
      priceValue: '₹600–₹800 प्रति व्यक्ति',
    },
    rooftop: {
      eyebrow: 'विशेष आकर्षण · रूफटॉप सीटिंग',
      headline: 'साधारण से ऊपर, आपका आदर्श स्थान।',
      description:
        'सरगासन के The Plutus में Pantaloons और Croma के ऊपर स्थित, Cafe Pride की रूफटॉप सीटिंग रोज़मर्रा के भोजन को खुले आकाश के नीचे एक खुशनुमा शाम में बदल देती है—रात 11:00 PM तक सुकून भरी बातचीत, ग्रुप सेलिब्रेशन और फैमिली डिनर के लिए उपयुक्त।',
      requestBtn: 'रूफटॉप टेबल का अनुरोध करें',
      viewLocationBtn: 'स्थान देखें',
      cardTitle: 'रूफटॉप विशेषताएं',
      terraceTag: 'ओपन-एयर टेरेस',
      terraceTitle: 'The Plutus पर शाम की बैठक',
      terraceDesc:
        'रात 11:00 PM तक मेहमानों का स्वागत करता हुआ गर्म रोशनी वाला आउटडोर डाइनिंग माहौल।',
      groupTitle: 'ग्रुप और फैमिली सीटिंग',
      groupDesc:
        'ग्रुप डाइनिंग और बच्चों सहित परिवार की शामों के लिए स्वागतपूर्ण और आरामदायक लेआउट।',
      hoursTitle: 'रात 11:00 PM तक खुला',
      hoursDesc:
        'देर शाम तक रूफटॉप डाइन-इन सेवा उपलब्ध, नीचे The Plutus में फ्री पार्किंग सुविधा के साथ।',
      cardFooterLeft: 'Cafe Pride · रूफटॉप सीटिंग',
    },
    menu: {
      eyebrow: 'पाक प्रदर्शनी · संपादन योग्य संरचना',
      headline: 'क्यूरेटेड फ्यूज़न मेनू आर्किटेक्चर',
      noticeStrong: 'मेनू प्रीव्यू टेम्पलेट:',
      noticeBody:
        'अंतिम मेनू पुष्टि होने तक Cafe Pride के व्यंजनों की तस्वीरों के साथ संपादन योग्य नाम और मूल्य प्लेसहोल्डर प्रदर्शित हैं। औसत खर्च:',
      avgSpendValue: '₹600–₹800 प्रति व्यक्ति',
      editableSlotsNote: '4 संपादन योग्य स्लॉट · डाइन-इन और टेकअवे',
      categories: {
        starters: {
          name: 'स्मॉल प्लेट्स और स्टार्टर्स',
          subtitle: 'श्रेणी लेआउट · संपादन योग्य व्यंजन स्लॉट',
          imageCaption: 'Cafe Pride किचन · क्रिस्पी ग्लेज़्ड प्लैटर',
          items: {
            'starter-01': {
              title: 'स्टार्टर डिश स्लॉट 01 (संपादन योग्य)',
              description:
                'यहाँ दिखाए गए ग्रिल्ड ट्रायो प्लैटर के लिए प्लेसहोल्डर — पुष्ट व्यंजन का नाम, मसाले और मात्रा विवरण जोड़ें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'starter-02': {
              title: 'स्टार्टर डिश स्लॉट 02 (संपादन योग्य)',
              description:
                'दिखाए गए वोक-टॉस्ड क्रिस्पी वेजिटेबल व्यंजन के लिए प्लेसहोल्डर — पुष्ट नाम और स्वाद विवरण से बदलें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'starter-03': {
              title: 'स्टार्टर डिश स्लॉट 03 (संपादन योग्य)',
              description:
                'दिखाए गए ग्लेज़्ड पनीर ऐपेटाइज़र के लिए प्लेसहोल्डर — पुष्ट व्यंजन नाम और सॉस विवरण अपडेट करें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'starter-04': {
              title: 'स्टार्टर डिश स्लॉट 04 (संपादन योग्य)',
              description:
                'दिखाए गए मेडिटेरेनियन शैली के मेज़े और डिप पेयरिंग के लिए प्लेसहोल्डर — सामग्री और मूल्य जोड़ें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
          },
        },
        mains: {
          name: 'फ्यूज़न मेन्स और प्लैटर्स',
          subtitle: 'श्रेणी लेआउट · संपादन योग्य व्यंजन स्लॉट',
          imageCaption: 'Cafe Pride डाइनिंग हॉल · मेन कोर्स टेबल सेवा',
          items: {
            'main-01': {
              title: 'मेन कोर्स स्लॉट 01 (संपादन योग्य)',
              description:
                'दिखाए गए गॉरमेट पेने पास्ता के लिए प्लेसहोल्डर — सॉस शैली, टॉपिंग और मूल्य के साथ अपडेट करें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'main-02': {
              title: 'मेन कोर्स स्लॉट 02 (संपादन योग्य)',
              description:
                'दिखाए गए आर्टिसनल पिज़्ज़ा के लिए प्लेसहोल्डर — क्रस्ट साइज, टॉपिंग और मूल्य जोड़ें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'main-03': {
              title: 'मेन कोर्स स्लॉट 03 (संपादन योग्य)',
              description:
                'दिखाए गए क्लासिक चीज़ पिज़्ज़ा के लिए प्लेसहोल्डर — रेस्टोरेंट के आधिकारिक नाम और मूल्य से कस्टमाइज़ करें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'main-04': {
              title: 'मेन कोर्स स्लॉट 04 (संपादन योग्य)',
              description:
                'दिखाए गए शेयरिंग प्लैटर के लिए प्लेसहोल्डर — ग्रुप डाइनिंग और रूफटॉप मुलाकातों के लिए आदर्श।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
          },
        },
        beverages: {
          name: 'बेवरेजेज और क्विक बाइट्स',
          subtitle: 'श्रेणी लेआउट · संपादन योग्य पेय स्लॉट',
          imageCaption: 'Cafe Pride लाउंज · शाम के रिफ्रेशमेंट और सेवा',
          items: {
            'bev-01': {
              title: 'बेवरेज स्लॉट 01 (संपादन योग्य)',
              description:
                'दिखाए गए Cafe Pride के सिग्नेचर लेयर्ड मॉकटेल्स के लिए प्लेसहोल्डर — पेय नाम और मूल्य जोड़ें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'bev-02': {
              title: 'कैफे बाइट स्लॉट 02 (संपादन योग्य)',
              description:
                'दिखाए गए स्टफ्ड रैप और डिप के लिए प्लेसहोल्डर — फिलिंग विकल्प और मूल्य अपडेट करें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'bev-03': {
              title: 'शेयरिंग बाइट स्लॉट 03 (संपादन योग्य)',
              description:
                'दिखाए गए क्रिस्प लवाश स्ट्रिप्स और डिप पेयरिंग के लिए प्लेसहोल्डर — सुकून भरी शाम के लिए उपयुक्त।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'bev-04': {
              title: 'बेवरेज स्लॉट 04 (संपादन योग्य)',
              description:
                'रात 11:00 PM तक परोसी जाने वाली स्पेशलिटी कॉफी, कूलर्स या मॉकटेल्स के लिए प्लेसहोल्डर।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
          },
        },
        desserts: {
          name: 'डेज़र्ट और मिठाइयाँ',
          subtitle: 'श्रेणी लेआउट · संपादन योग्य डेज़र्ट स्लॉट',
          imageCaption: 'Cafe Pride डाइनिंग हॉल · शाम की डेज़र्ट सेवा',
          items: {
            'des-01': {
              title: 'डेज़र्ट स्लॉट 01 (संपादन योग्य)',
              description:
                'दिखाए गए पिस्ता-गार्निश्ड डेज़र्ट के लिए प्लेसहोल्डर — पुष्ट नाम और मूल्य जोड़ें।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'des-02': {
              title: 'डेज़र्ट स्लॉट 02 (संपादन योग्य)',
              description:
                'परिवार और ग्रुप डाइनिंग के लिए उपयुक्त गर्म मिठाइयों और पेटीसरी विकल्पों के लिए प्लेसहोल्डर।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'des-03': {
              title: 'डेज़र्ट स्लॉट 03 (संपादन योग्य)',
              description:
                'रात 11:00 PM तक डाइन-इन, टेकअवे या डिलीवरी के लिए उपलब्ध चिल्ड डेज़र्ट्स के लिए प्लेसहोल्डर।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
            'des-04': {
              title: 'डेज़र्ट स्लॉट 04 (संपादन योग्य)',
              description:
                'विशेष अवसरों के लिए टेबल डेज़र्ट्स और डिनर के बाद की मिठाइयों के लिए प्लेसहोल्डर।',
              priceLabel: '₹ — संपादन योग्य',
              note: 'प्लेसहोल्डर · मेनू अपडेट के लिए तैयार',
            },
          },
        },
      },
    },
    gallery: {
      eyebrow: 'Cafe Pride विज़ुअल गैलरी',
      headline: 'परिसर और रसोई की झलक',
      subhead:
        'सरगासन के The Plutus में Cafe Pride के डाइनिंग रूम, रूफटॉप शाम के माहौल, फ्यूज़न व्यंजनों और सिग्नेचर पेय पदार्थों का अवलोकन करें।',
      photographsSuffix: 'तस्वीरें',
      filters: {
        all: 'सभी',
        spaces: 'स्थान और माहौल',
        culinary: 'व्यंजन',
        beverages: 'पेय और मिठाइयाँ',
      },
      wideHeading: 'प्रमुख वास्तुकला और पाक दृश्य',
      wideCountSuffix: 'दृश्य',
      squareHeading: 'व्यंजन, मॉकटेल्स और टेबल झलकियाँ',
      squareCountSuffix: 'तस्वीरें',
      items: {
        'gal-wide-1': {
          title: 'मुख्य डाइनिंग रूम और सीलिंग लाइटिंग',
          caption: 'Cafe Pride · गर्म सीलिंग लाइटिंग और आरामदायक टेराकोटा सीटिंग',
        },
        'gal-wide-2': {
          title: 'क्रिस्पी ग्लेज़्ड फ्यूज़न प्लैटर',
          caption: 'Cafe Pride · तिल, स्प्रिंग अनियन और चेरी टमाटर से सजी डिश',
        },
        'gal-wide-3': {
          title: 'पैनोरमिक ईवनिंग लाउंज',
          caption: 'Cafe Pride · The Plutus की शाम की खिड़कियों के पास खुला डाइनिंग फ्लोर',
        },
        'gal-wide-4': {
          title: 'ग्रैंड हॉल और वॉल आर्ट',
          caption: 'Cafe Pride · ग्रुप डाइनिंग के लिए भव्य और विशाल व्यवस्था',
        },
        'gal-wide-5': {
          title: 'ब्रास-ट्रिम्ड टेबल गैलरी',
          caption: 'Cafe Pride · शानदार ग्लासवेयर, बरगंडी नैपकिन और ताजे फूल',
        },
        'gal-sq-1': {
          title: 'रूफटॉप शाम की सजावट',
          caption: 'Cafe Pride · शाम के डिनर के लिए रोशन ओपन-एयर रूफटॉप टेबल',
        },
        'gal-sq-2': {
          title: 'सिग्नेचर लेयर्ड मॉकटेल्स',
          caption: 'Cafe Pride · ठंडे और ताज़गी भरे रंगीन मॉकटेल्स',
        },
        'gal-sq-3': {
          title: 'तंदूरी स्टार्टर ट्रायो',
          caption: 'Cafe Pride · हरी चटनी के साथ तीन तरह के ग्रिल्ड स्टार्टर्स',
        },
        'gal-sq-4': {
          title: 'आर्टिसनल पेने पास्ता',
          caption: 'Cafe Pride · ऑलिव और हर्ब्स के साथ स्वादिष्ट पेने पास्ता',
        },
        'gal-sq-5': {
          title: 'गॉरमेट गार्डन पिज़्ज़ा',
          caption: 'Cafe Pride · लकड़ी के बोर्ड पर परोसा गया वेजिटेबल व ऑलिव पिज़्ज़ा',
        },
        'gal-sq-6': {
          title: 'वोक-टॉस्ड चिली ग्रीन्स',
          caption: 'Cafe Pride · तिल और हरे प्याज़ के साथ क्रिस्पी वोक सब्ज़ियाँ',
        },
        'gal-sq-7': {
          title: 'ग्लेज़्ड पनीर प्रस्तुति',
          caption: 'Cafe Pride · मसालेदार सॉस के साथ पनीर की खास प्रस्तुति',
        },
        'gal-sq-8': {
          title: 'मेडिटेरेनियन शेयरिंग प्लैटर',
          caption: 'Cafe Pride · हाउस डिप्स, क्रिस्प्स और हर्ब सलाद के साथ प्लैटर',
        },
        'gal-sq-9': {
          title: 'पिस्ता डेज़र्ट स्फीयर्स',
          caption: 'Cafe Pride · पिस्ता और चॉकलेट से सजी मिठाई',
        },
        'gal-sq-10': {
          title: 'स्टफ्ड आर्टिसन रैप',
          caption: 'Cafe Pride · क्रीमी डिपिंग सॉस के साथ गरमागरम रैप',
        },
        'gal-sq-11': {
          title: 'क्लासिक चीज़ बोर्ड पिज़्ज़ा',
          caption: 'Cafe Pride · डार्क हार्डवुड बोर्ड पर गरमागरम पिज़्ज़ा',
        },
        'gal-sq-12': {
          title: 'हमस और हर्ब तबूले',
          caption: 'Cafe Pride · ताज़ा तैयार मेज़े बाउल',
        },
        'gal-sq-13': {
          title: 'क्रिस्प लवाश और डिप्स',
          caption: 'Cafe Pride · तीन तरह के डिप्स के साथ क्रिस्पी लवाश स्ट्रिप्स',
        },
        'gal-sq-14': {
          title: 'फोर-सीटर डाइनिंग टेबल',
          caption: 'Cafe Pride · छोटे समूहों और परिवारों के लिए आरामदायक बैठक',
        },
        'gal-sq-15': {
          title: 'हॉस्पिटैलिटी टेबल बुके',
          caption: 'Cafe Pride · मुख्य डाइनिंग हॉल में ताजे फूलों का स्वागत',
        },
      },
      closeLightboxAria: 'लाइटबॉक्स बंद करें',
      prevImageAria: 'पिछली तस्वीर',
      nextImageAria: 'अगली तस्वीर',
    },
    reviews: {
      eyebrow: 'सत्यापित अतिथि प्रतिष्ठा',
      headline: 'सरगासन और गांधीनगर में सराहा गया',
      description:
        'नीचे दी गई प्रत्येक विशेषता Cafe Pride के सत्यापित Google बिज़नेस प्रोफाइल और अतिथियों द्वारा पसंद की गई सुविधाओं को दर्शाती है—बिना किसी काल्पनिक समीक्षा के। Google Maps पर वास्तविक समीक्षाएं पढ़ें।',
      ratingOutOf: '/ 5 Google रेटिंग',
      reviewsCountLabel: '114 Google समीक्षाएं',
      viewProfileBtn: 'Google प्रोफाइल देखें',
      sliderLabel: 'सत्यापित प्रोफाइल मुख्य बिंदु',
      prevAria: 'पिछली विशेषता',
      nextAria: 'अगली विशेषता',
      highlights: [
        {
          id: 'hl-1',
          index: '01',
          title: '4.7-स्टार Google प्रतिष्ठा',
          category: 'सत्यापित Google बिज़नेस प्रोफाइल',
          summary:
            '114 Google समीक्षाओं में 5 में से 4.7 स्टार रेटिंग, जो सरगासन में Cafe Pride के फ्यूज़न किचन और आतिथ्य के प्रति अतिथियों के विश्वास को दर्शाती है।',
          verifiedDetail: '4.7 ★ रेटिंग · 114 Google समीक्षाएं',
        },
        {
          id: 'hl-2',
          index: '02',
          title: 'सिग्नेचर रूफटॉप सीटिंग',
          category: 'डाइनिंग वातावरण',
          summary:
            'The Plutus के ऊपर खुला रूफटॉप स्थान, जो रात 11:00 PM तक सुकून भरी शाम की बातचीत और भोजन के लिए आदर्श है।',
          verifiedDetail: 'रूफटॉप सीटिंग · 11:00 PM तक खुला',
        },
        {
          id: 'hl-3',
          index: '03',
          title: 'समूहों और परिवारों के लिए उपयुक्त',
          category: 'अतिथि अनुभव',
          summary:
            'ग्रुप डाइनिंग समारोहों और बच्चों सहित सभी उम्र के मेहमानों के लिए आरामदायक और परिवार-अनुकूल माहौल।',
          verifiedDetail: 'ग्रुप डाइनिंग · बच्चों के लिए उपयुक्त',
        },
        {
          id: 'hl-4',
          index: '04',
          title: 'सुलभ लक्ज़री मूल्य',
          category: 'मूल्य और सुविधा',
          summary:
            'फ्री पार्किंग और सहज NFC मोबाइल पेमेंट्स के साथ ₹600–₹800 प्रति व्यक्ति की सीमा में आधुनिक फ्यूज़न डाइनिंग।',
          verifiedDetail: '₹600–₹800 प्रति व्यक्ति · फ्री पार्किंग · NFC पेमेंट',
        },
        {
          id: 'hl-5',
          index: '05',
          title: 'पांच लचीले सेवा विकल्प',
          category: 'सेवा विकल्प',
          summary:
            'डाइन-इन के माध्यम से पूर्ण टेबल सेवा का आनंद लें, या कर्बसाइड पिकअप, टेकअवे, डिलीवरी और नो-कॉन्टैक्ट डिलीवरी से ऑर्डर करें।',
          verifiedDetail: 'डाइन-इन · टेकअवे · डिलीवरी · कर्बसाइड पिकअप',
        },
      ],
    },
    reservation: {
      eyebrow: 'टेबल पूछताछ · डेमो इंटरफ़ेस',
      headline: 'Cafe Pride में अपनी शाम आरक्षित करें',
      description:
        'सरगासन में रूफटॉप डिनर, फैमिली आउटिंग या ग्रुप डाइनिंग की योजना बना रहे हैं? नीचे अपना टेबल अनुरोध तैयार करें या सीधे हमारी टीम से बात करें।',
      eveningTitle: 'रात 11:00 PM तक शाम का भोजन',
      eveningSub: 'रूफटॉप सीटिंग · ग्रुप डाइनिंग · बच्चों के लिए उपयुक्त',
      deskTitle: 'सीधा आरक्षण डेस्क',
      demoLabel: 'प्रेज़ेंटेशन डेमो सूचना:',
      demoNote:
        'यह ऑनलाइन फॉर्म इंटरैक्टिव बुकिंग अनुभव दिखाता है और लाइव आरक्षण सिस्टम से जुड़ा नहीं है। अपनी बुकिंग पक्की करने के लिए कृपया 090332 46071 पर कॉल करें।',
      previewTag: 'डेमो सबमिशन प्रीव्यू · ऑनलाइन कन्फर्म नहीं',
      previewHeading: 'टेबल कन्फर्म करने के लिए कृपया कॉल करें',
      previewBody:
        'यह वेबसाइट एक प्रेज़ेंटेशन डेमो है और स्वचालित बुकिंग सिस्टम से जुड़ी नहीं है। अभी कोई आरक्षण पक्का नहीं हुआ है—कृपया नीचे दिए विकल्पों से सीधे Cafe Pride से संपर्क करें।',
      guestNameLabel: 'अतिथि का नाम',
      phoneLabel: 'फोन नंबर',
      dateTimeLabel: 'तारीख और पसंदीदा समय',
      partySizeLabel: 'मेहमानों की संख्या',
      specialRequestLabel: 'विशेष अनुरोध',
      callBtnPrefix: 'कॉल करें',
      whatsappBtn: 'WhatsApp से भेजें',
      modifyBtn: 'विवरण बदलें',
      formTitle: 'टेबल अनुरोध विवरण',
      formTag: 'रूफटॉप और इनडोर',
      nameInputLabel: 'ग्राहक का नाम',
      namePlaceholder: 'आपका पूरा नाम',
      phoneInputLabel: 'फोन नंबर',
      phonePlaceholder: 'जैसे 98765 43210',
      dateInputLabel: 'तारीख',
      timeInputLabel: 'पसंदीदा समय',
      guestsInputLabel: 'मेहमानों की संख्या',
      requestInputLabel: 'विशेष अनुरोध (वैकल्पिक)',
      requestPlaceholder:
        'रूफटॉप सीटिंग प्राथमिकता, फैमिली टेबल या ग्रुप डाइनिंग अवसर...',
      submitBtn: 'आरक्षण का अनुरोध करें',
      footerHint: 'रात 11:00 PM तक खुला · फ्री पार्किंग',
      guestOptions: [
        '2 मेहमान',
        '3 मेहमान',
        '4 मेहमान',
        '5 मेहमान',
        '6 मेहमान',
        '8+ मेहमान (ग्रुप डाइनिंग)',
      ],
      errors: {
        invalidName: 'कृपया अपना पूरा नाम दर्ज करें।',
        invalidPhone: 'कृपया एक मान्य 10-अंकों का फोन नंबर दर्ज करें।',
        invalidDate: 'कृपया भोजन की पसंदीदा तारीख चुनें।',
      },
    },
    contact: {
      eyebrow: 'मिलें और जुड़ें',
      headline: 'सरगासन में Cafe Pride खोजें',
      addressLabel: 'रेस्टोरेंट का पता',
      addressValue:
        'The Plutus, Ashka Hospital के सामने, Pantaloons और Croma के ऊपर, सरगासन, गांधीनगर, गुजरात 382419, भारत।',
      phoneLabel: 'फोन',
      closingLabel: 'बंद होने का समय',
      closingValue: 'रात 11:00 PM तक खुला',
      callBtnPrefix: 'कॉल करें',
      directionsBtn: 'दिशा-निर्देश प्राप्त करें',
      whatsappBtn: 'WhatsApp पर संपर्क करें',
      mapAmenities: 'फ्री पार्किंग · फ्री स्ट्रीट पार्किंग · NFC मोबाइल पेमेंट्स',
      openMapsBtn: 'Google Maps में खोलें',
    },
    footer: {
      tagline:
        'सरगासन, गांधीनगर में रूफटॉप सीटिंग वाला फ्यूज़न रेस्टोरेंट। रात 11:00 PM तक खुला।',
      exploreHeading: 'एक्सप्लोर करें',
      locationHeading: 'स्थान और संपर्क',
      mapsBtn: 'Google Maps',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      cityLine: 'सरगासन, गांधीनगर · गुजरात 382419',
    },
    whatsapp: {
      ariaLabel: 'WhatsApp पर Cafe Pride से चैट करें',
      hoverLabel: 'WhatsApp पर चैट करें',
      greeting:
        'नमस्ते Cafe Pride, मैं टेबल आरक्षण और डाइनिंग विवरण के बारे में जानकारी लेना चाहता/चाहती हूँ।',
    },
  },
};

export const MENU_CATEGORY_IDS = ['starters', 'mains', 'beverages', 'desserts'] as const;
export const MENU_IMAGE_MAP: Record<
  string,
  { featuredImage: string; imageAlt: string; itemThumbnails: Record<string, { src: string; alt: string }> }
> = {
  starters: {
    featuredImage: RESTAURANT_IMAGES.signatureStarterWide,
    imageAlt: 'Cafe Pride crispy glazed starter platter garnished with sesame and herbs',
    itemThumbnails: {
      'starter-01': { src: RESTAURANT_IMAGES.tandooriTrio, alt: 'Cafe Pride grilled starter trio platters with green chutney' },
      'starter-02': { src: RESTAURANT_IMAGES.wokCrispyVeggies, alt: 'Cafe Pride wok-tossed crispy vegetables with sesame and scallions' },
      'starter-03': { src: RESTAURANT_IMAGES.glazedPaneerRow, alt: 'Cafe Pride glazed paneer cubes garnished with peppers and basil' },
      'starter-04': { src: RESTAURANT_IMAGES.mezzeClose, alt: 'Cafe Pride mezze dip, crisp salad, and savory bites on wooden board' },
    },
  },
  mains: {
    featuredImage: RESTAURANT_IMAGES.interiorTables,
    imageAlt: 'Cafe Pride set dining tables prepared for main course service',
    itemThumbnails: {
      'main-01': { src: RESTAURANT_IMAGES.pennePasta, alt: 'Cafe Pride penne pasta with olives, herbs, and cherry tomato' },
      'main-02': { src: RESTAURANT_IMAGES.pizzaVeggieBoard, alt: 'Cafe Pride artisanal vegetable and olive pizza on wooden board' },
      'main-03': { src: RESTAURANT_IMAGES.pizzaClassicBoard, alt: 'Cafe Pride freshly baked pizza served on dark wooden peel' },
      'main-04': { src: RESTAURANT_IMAGES.mezzePlatter, alt: 'Cafe Pride sharing mezze platter with dips, crisps, and salad' },
    },
  },
  beverages: {
    featuredImage: RESTAURANT_IMAGES.interiorPanoramic,
    imageAlt: 'Cafe Pride evening lounge and beverage counter atmosphere',
    itemThumbnails: {
      'bev-01': { src: RESTAURANT_IMAGES.mocktailsLayered, alt: 'Cafe Pride signature layered mocktails served in tall glasses' },
      'bev-02': { src: RESTAURANT_IMAGES.stuffedWrap, alt: 'Cafe Pride stuffed wrap served with house dipping sauce' },
      'bev-03': { src: RESTAURANT_IMAGES.mezzeCrisps, alt: 'Cafe Pride lavash crisps with creamy dip and fresh herb salad' },
      'bev-04': { src: RESTAURANT_IMAGES.tableFlorals, alt: 'Cafe Pride table floral centerpiece and dining backdrop' },
    },
  },
  desserts: {
    featuredImage: RESTAURANT_IMAGES.interiorGrand,
    imageAlt: 'Cafe Pride spacious interior dining room during evening service',
    itemThumbnails: {
      'des-01': { src: RESTAURANT_IMAGES.dessertSpheres, alt: 'Cafe Pride pistachio-topped dessert spheres with chocolate drizzle' },
      'des-02': { src: RESTAURANT_IMAGES.rooftopTerraceReal, alt: 'Cafe Pride evening rooftop table with floral arrangement' },
      'des-03': { src: RESTAURANT_IMAGES.mocktailsLayered, alt: 'Cafe Pride chilled layered refreshments' },
      'des-04': { src: RESTAURANT_IMAGES.interiorFourTop, alt: 'Cafe Pride cozy four-seat dining table setup' },
    },
  },
};

export const STATIC_RESTAURANT_CONTACTS = RESTAURANT_INFO;
