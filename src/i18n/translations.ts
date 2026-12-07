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

export interface FaqItemCopy {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationSchema {
  documentTitle: string;
  nav: {
    home: string;
    about: string;
    experience: string;
    celebrations: string;
    menu: string;
    gallery: string;
    reviews: string;
    faq: string;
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
    contactUs: string;
    ratingLabel: string;
    reviewsSuffix: string;
    hoursLabel: string;
    hoursValue: string;
    servicesLabel: string;
    servicesValue: string;
    locationLabel: string;
    locationValue: string;
    scrollAria: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    description: string;
    pillars: Array<{ index: string; title: string; detail: string }>;
    servicesHeading: string;
    services: string[];
    highlightsHeading: string;
    highlights: string[];
    imageCaption: string;
    hoursShort: string;
  };
  experience: {
    eyebrow: string;
    headline: string;
    description: string;
    bookBtn: string;
    viewLocationBtn: string;
    cardTitle: string;
    insetTag: string;
    insetTitle: string;
    insetDesc: string;
    diningTitle: string;
    diningDesc: string;
    hoursTitle: string;
    hoursDesc: string;
    cardFooterLeft: string;
  };
  celebrations: {
    eyebrow: string;
    headline: string;
    description: string;
    planBtn: string;
    cards: Array<{
      id: string;
      index: string;
      tag: string;
      title: string;
      description: string;
      detail: string;
    }>;
  };
  menu: {
    eyebrow: string;
    headline: string;
    noticeStrong: string;
    noticeBody: string;
    categoriesOverviewLabel: string;
    slotsStatusNote: string;
    categories: Record<string, LocalizedMenuCategoryCopy>;
  };
  gallery: {
    eyebrow: string;
    headline: string;
    subhead: string;
    photographsSuffix: string;
    filters: {
      all: string;
      ambience: string;
      food: string;
      celebrations: string;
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
  faq: {
    eyebrow: string;
    headline: string;
    subhead: string;
    items: FaqItemCopy[];
  };
  reservation: {
    eyebrow: string;
    headline: string;
    description: string;
    hoursTitle: string;
    hoursSub: string;
    deskTitle: string;
    demoLabel: string;
    demoNote: string;
    previewTag: string;
    previewHeading: string;
    previewBody: string;
    guestNameLabel: string;
    phoneLabel: string;
    dateTimeLabel: string;
    occasionLabel: string;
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
    occasionInputLabel: string;
    requestInputLabel: string;
    requestPlaceholder: string;
    submitBtn: string;
    footerHint: string;
    occasionOptions: string[];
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
    hoursLabel: string;
    hoursValue: string;
    servicesLabel: string;
    servicesValue: string;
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
      "Black Bird's Cafe — Cafe & Restaurant in Naroda, Ahmedabad",
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      celebrations: 'Celebrations',
      menu: 'Menu',
      gallery: 'Gallery',
      reviews: 'Reviews',
      faq: 'FAQ',
      contact: 'Contact',
      reserveCta: 'Book a Table',
      languageLabel: 'Language',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      callLabel: 'Call',
    },
    hero: {
      kickerCategory: 'Cafe & Restaurant',
      kickerLocation: 'Naroda, Ahmedabad',
      kickerHighlight: 'Dine-in & Takeaway',
      headline: "Crafted Comfort & Bold Cafe Flavors",
      subhead:
        "Welcome to Black Bird's Cafe at Pearl Villa and Plaza, Near Shalby Hospital, Naroda. Enjoy freshly prepared pizzas, thick shakes, pasta, snacks, and memorable celebrations every day from 10:00 AM to 11:00 PM.",
      exploreMenu: 'Explore Menu',
      contactUs: 'Contact Us',
      ratingLabel: 'Google Rating',
      reviewsSuffix: 'Reviews',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Every day · 10:00 AM – 11:00 PM',
      servicesLabel: 'Service Modes',
      servicesValue: 'Dine-in & Takeaway',
      locationLabel: 'Address',
      locationValue: 'Pearl Villa & Plaza, Naroda',
      scrollAria: "Scroll to About Black Bird's Cafe",
    },
    about: {
      eyebrow: "About Black Bird's Cafe · Naroda",
      headline: 'Where Great Food Meets Every Celebration.',
      description:
        "Located at 325, Pearl Villa and Plaza, Near Shalby Hospital in Naroda, Ahmedabad, Black Bird's Cafe blends warm cafe hospitality with a versatile multi-category kitchen. Open every day from 10:00 AM to 11:00 PM, we welcome casual coffee meetups, family dine-in evenings, quick takeaways, and joyful group celebrations.",
      pillars: [
        {
          index: '01',
          title: 'Cafe & Restaurant',
          detail:
            'Serving fresh pizzas, burgers, sandwiches, thick shakes, Maggi, pasta, frankies, Chinese fast food, coffee, and mocktails.',
        },
        {
          index: '02',
          title: 'Dine-in & Takeaway',
          detail:
            'Relax at our Naroda cafe tables with attentive service or pick up your freshly prepared favorites on the go.',
        },
        {
          index: '03',
          title: 'Open Daily 10 AM – 11 PM',
          detail:
            'Consistent every-day service from morning coffee cravings at 10:00 AM through late-evening dinners until 11:00 PM.',
        },
        {
          index: '04',
          title: 'Built for Celebrations',
          detail:
            'A welcoming destination in Naroda for Birthday Parties, Anniversary Celebrations, and all types of celebrations.',
        },
      ],
      servicesHeading: 'Verified Services',
      services: ['Dine-in', 'Takeaway'],
      highlightsHeading: 'Occasions & Business Highlights',
      highlights: [
        'Birthday Parties',
        'Anniversary Celebrations',
        'All Types of Celebrations',
        'Cafe & Restaurant · Naroda',
      ],
      imageCaption: "Black Bird's Cafe · Naroda, Ahmedabad",
      hoursShort: '10:00 AM – 11:00 PM',
    },
    experience: {
      eyebrow: 'The Cafe Experience · Pearl Villa & Plaza',
      headline: 'Warm Ambience. Unhurried Evenings.',
      description:
        "From daytime thick shakes and coffee conversations to vibrant evening dinners with friends and family, Black Bird's Cafe offers a distinct black-and-amber atmosphere designed for comfort in the heart of Naroda.",
      bookBtn: 'Book a Table or Party',
      viewLocationBtn: 'View on Google Maps',
      cardTitle: "Black Bird's Atmosphere",
      insetTag: 'Naroda Destination',
      insetTitle: 'Pearl Villa & Plaza',
      insetDesc:
        'Conveniently situated near Shalby Hospital for effortless everyday visits and group gatherings.',
      diningTitle: 'Freshly Prepared Menu Variety',
      diningDesc:
        'Nine crowd-favorite food & beverage categories served hot for Dine-in and packed fresh for Takeaway.',
      hoursTitle: 'Daily Opening Hours',
      hoursDesc: 'Open every day from 10:00 AM to 11:00 PM.',
      cardFooterLeft: '325, Pearl Villa and Plaza · Naroda',
    },
    celebrations: {
      eyebrow: 'Special Celebrations · Signboard Highlights',
      headline: 'Celebrate Every Milestone With Us',
      description:
        "Whether you are planning an intimate surprise or a lively group gathering in Naroda, Black Bird's Cafe hosts your special moments with warmth and custom hospitality.",
      planBtn: 'Inquire for Celebration',
      cards: [
        {
          id: 'birthday',
          index: '01',
          tag: 'Milestone Moments',
          title: 'Birthday Parties',
          description:
            'Gather friends and family at Pearl Villa and Plaza for joyful birthday celebrations paired with pizzas, shakes, mocktails, and group favorites.',
          detail: 'Dine-in Group Hosting · 10:00 AM – 11:00 PM',
        },
        {
          id: 'anniversary',
          index: '02',
          tag: 'Memorable Evenings',
          title: 'Anniversary Celebrations',
          description:
            'Celebrate another cherished year together over warm cafe lighting, handcrafted pasta, coffee, and attentive table hospitality.',
          detail: 'Table Reservation Inquiry Available',
        },
        {
          id: 'all-celebrations',
          index: '03',
          tag: 'Custom Gatherings',
          title: 'All Types of Celebrations',
          description:
            'From college farewells and team treats to family get-togethers and festive meetups, every celebration finds a welcoming table here.',
          detail: 'Naroda, Ahmedabad · +91 93166 76958',
        },
      ],
    },
    menu: {
      eyebrow: "Food Categories & Menu · Black Bird's Cafe",
      headline: 'Explore All Nine Cafe Categories',
      noticeStrong: 'Authentic Menu Structure:',
      noticeBody:
        "All 9 Black Bird's Cafe food & beverage categories are organized below. Exact dish titles and prices will be populated strictly from uploaded original menu photos without guessing or inventing entries.",
      categoriesOverviewLabel: 'Quick Category Showcase',
      slotsStatusNote: 'Ready for Uploaded Menu Photos',
      categories: {
        pizza: {
          name: 'Pizza',
          subtitle: 'Category 01 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Pizza Showcase",
          items: {
            'pizza-01': {
              title: 'Pizza Menu Items (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe pizza menu image to display exact pizza names and verified prices here.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'pizza-02': {
              title: 'Classic & Special Pizzas (From Menu Photo)',
              description:
                'Ready to populate additional pizza options directly from your uploaded menu card.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
        burgers: {
          name: 'Burgers',
          subtitle: 'Category 02 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Burgers Showcase",
          items: {
            'burgers-01': {
              title: 'Burger Menu Items (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe burger menu photo to display verified burger names and exact prices.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'burgers-02': {
              title: 'Cafe Signature Burgers (From Menu Photo)',
              description:
                'Prepared to match your original burger section word-for-word once uploaded.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
        sandwiches: {
          name: 'Sandwiches',
          subtitle: 'Category 03 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Sandwiches Showcase",
          items: {
            'sandwiches-01': {
              title: 'Sandwich Menu Items (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe sandwich menu image to display exact grilled & club sandwich pricing.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'sandwiches-02': {
              title: 'Club & Grilled Sandwiches (From Menu Photo)',
              description:
                'Ready to list every sandwich item verbatim from your original cafe menu card.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
        'thick-shakes': {
          name: 'Thick Shakes',
          subtitle: 'Category 04 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Thick Shakes Showcase",
          items: {
            'shakes-01': {
              title: 'Thick Shake Items (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe shake menu photo to showcase verified flavors and pricing.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'shakes-02': {
              title: 'Signature Thick Shakes (From Menu Photo)',
              description:
                'Prepared for thick shake selections straight from your beverage menu.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
        maggi: {
          name: 'Maggi',
          subtitle: 'Category 05 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Maggi Showcase",
          items: {
            'maggi-01': {
              title: 'Maggi Varieties (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe Maggi section photo to populate exact varieties and verified prices.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'maggi-02': {
              title: 'Special Cafe Maggi (From Menu Photo)',
              description:
                'Ready to list every Maggi entry accurately from your menu image.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
        pasta: {
          name: 'Pasta',
          subtitle: 'Category 06 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Pasta Showcase",
          items: {
            'pasta-01': {
              title: 'Pasta Menu Items (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe pasta menu image to show exact pasta styles and verified pricing.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'pasta-02': {
              title: 'Saucy & Baked Pasta (From Menu Photo)',
              description:
                'Ready to mirror exact pasta names and prices from your uploaded menu.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
        frankie: {
          name: 'Frankie',
          subtitle: 'Category 07 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Frankie Showcase",
          items: {
            'frankie-01': {
              title: 'Frankie Menu Items (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe frankie menu image to show exact roll flavors and prices.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'frankie-02': {
              title: 'Loaded Frankie Rolls (From Menu Photo)',
              description:
                'Ready to display verified frankie options directly from your menu photo.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
        chinese: {
          name: 'Chinese / Fast Food',
          subtitle: 'Category 08 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Chinese & Fast Food Showcase",
          items: {
            'chinese-01': {
              title: 'Chinese & Fast Food Items (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe Chinese/Fast Food menu photo to display exact dishes and prices.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'chinese-02': {
              title: 'Indo-Chinese & Fast Food (From Menu Photo)',
              description:
                'Ready for noodles, starters, and fast-food entries directly from your menu card.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
        'coffee-mocktails': {
          name: 'Coffee & Mocktails',
          subtitle: 'Category 09 · Verified Menu Photo Pending',
          imageCaption: "Black Bird's Cafe · Coffee & Mocktails Showcase",
          items: {
            'coffee-01': {
              title: 'Coffee & Mocktail Items (From Menu Photo)',
              description:
                "Upload Black Bird's Cafe coffee & mocktails menu photo to show verified drinks and pricing.",
              priceLabel: '₹ — Menu Photo',
              note: 'Zero Invented Prices',
            },
            'coffee-02': {
              title: 'Hot Coffees & Cool Mocktails (From Menu Photo)',
              description:
                'Ready for coffee classics and refreshing mocktails from your uploaded menu.',
              priceLabel: '₹ — Menu Photo',
              note: 'Dine-in & Takeaway',
            },
          },
        },
      },
    },
    gallery: {
      eyebrow: "Visual Showcase · Black Bird's Cafe",
      headline: 'Cafe Ambience, Food & Celebrations',
      subhead:
        "Browse real Black Bird's Cafe interior spaces, signature food plates, and custom celebration setups in Naroda. Click any photo to inspect fullscreen.",
      photographsSuffix: 'Original Photos',
      filters: {
        all: 'All',
        ambience: 'Cafe & Ambience',
        food: 'Food & Beverages',
        celebrations: 'Celebrations',
      },
      wideHeading: 'Featured Cafe & Dining Highlights',
      wideCountSuffix: 'Photos',
      squareHeading: 'Food, Interior & Celebration Collection',
      squareCountSuffix: 'Photos',
      items: {
        'bbc-wide-1': {
          title: "Black Bird's Cafe Brick Signage & Lounge",
          caption: "Black Bird's Cafe · Signature brick wall, green turf, and lounge seating in Naroda",
        },
        'bbc-wide-2': {
          title: 'Black & Gold Birthday Ring Setup',
          caption: "Black Bird's Cafe · Custom balloon arch and vine ceiling for birthday parties",
        },
        'bbc-wide-3': {
          title: 'Oven-Fresh Cheesy Pizza',
          caption: "Black Bird's Cafe · Golden-crust cheese pizza served hot from the kitchen",
        },
        'bbc-wide-4': {
          title: 'Rose-Petal & Candlelight Table',
          caption: "Black Bird's Cafe · Intimate heart-shaped rose petal setup for anniversaries",
        },
        'bbc-wide-5': {
          title: 'Candlelit Grilled Sandwich Platter',
          caption: "Black Bird's Cafe · Crispy grilled sandwiches plated for evening celebrations",
        },
        'bbc-sq-1': {
          title: "Black Bird's Cafe Glass Entrance",
          caption: "Black Bird's Cafe · Entrance doors featuring the red winged emblem in Naroda",
        },
        'bbc-sq-2': {
          title: 'Brick Wall & Warm Edison Lights',
          caption: "Black Bird's Cafe · Iconic brick feature wall with glowing filament lamps",
        },
        'bbc-sq-3': {
          title: 'Evening Outdoor Courtyard',
          caption: "Black Bird's Cafe · Illuminated winged emblem over evening lounge seating",
        },
        'bbc-sq-4': {
          title: 'Cozy Lounge & Vine Ceiling',
          caption: "Black Bird's Cafe · Plush sofa seating with hanging greenery and rope partitions",
        },
        'bbc-sq-5': {
          title: 'Indoor Celebration Lounge',
          caption: "Black Bird's Cafe · Relaxed corner seating ready for group gatherings",
        },
        'bbc-sq-6': {
          title: 'Creamy Pasta & Choco Dessert',
          caption: "Black Bird's Cafe · Fresh pasta bowl and dessert served at the cafe table",
        },
        'bbc-sq-7': {
          title: 'Chocolate Thick Shake & Garlic Bread',
          caption: "Black Bird's Cafe · Rich chocolate shake paired with garlic bread and grilled sandwich",
        },
        'bbc-sq-8': {
          title: 'Loaded Cafe Burger & Fries',
          caption: "Black Bird's Cafe · Signature burger platter with crisp golden fries",
        },
        'bbc-sq-9': {
          title: 'Smoky Onion & Cheese Pizza',
          caption: "Black Bird's Cafe · Stone-baked pizza topped with melted cheese and red onions",
        },
        'bbc-sq-10': {
          title: 'Golden Corn Cheese Sandwich',
          caption: "Black Bird's Cafe · Double-layered grilled corn and cheese toast",
        },
        'bbc-sq-11': {
          title: 'Club Sandwich & Seasoned Fries',
          caption: "Black Bird's Cafe · Crisp toasted club sandwich with thick-cut fries",
        },
        'bbc-sq-12': {
          title: 'Hot Ceramic Cup Brew',
          caption: "Black Bird's Cafe · Warm freshly brewed cup served in artisan stoneware",
        },
        'bbc-sq-13': {
          title: 'Red & Gold Birthday Lounge',
          caption: "Black Bird's Cafe · Signature birthday celebration setup with custom foil letters",
        },
        'bbc-sq-14': {
          title: 'Silver Canopy Cake Celebration',
          caption: "Black Bird's Cafe · Illuminated Happy Birthday canopy with cake table",
        },
        'bbc-sq-15': {
          title: 'Candlelit Rose-Petal Aisle',
          caption: "Black Bird's Cafe · Festive black and yellow birthday arch with rose petals",
        },
        'bbc-sq-16': {
          title: 'Pastel & Gold Birthday Arch',
          caption: "Black Bird's Cafe · Glowing neon birthday backdrop with lounge seating",
        },
        'bbc-sq-17': {
          title: 'Crimson & Black Party Backdrop',
          caption: "Black Bird's Cafe · Dramatic balloon ceiling and rose-petal celebration booth",
        },
        'bbc-sq-18': {
          title: 'Ruby Heart Balloon Booth',
          caption: "Black Bird's Cafe · Crimson heart arch with canopy lights for milestone parties",
        },
        'bbc-sq-19': {
          title: 'Private Celebration Canopy',
          caption: "Black Bird's Cafe · Red, white, and black balloon arch with cozy sofa seating",
        },
        'bbc-sq-20': {
          title: 'Golden Pearl Event Decor',
          caption: "Black Bird's Cafe · Elegant white, silver, and gold balloon styling for events",
        },
      },
      closeLightboxAria: 'Close gallery preview',
      prevImageAria: 'Previous frame',
      nextImageAria: 'Next frame',
    },
    reviews: {
      eyebrow: 'Google Business Profile · Verified Rating',
      headline: 'Rated 4.4 Stars by 479 Guests',
      description:
        "Black Bird's Cafe holds a 4.4-star Google rating across 479 reviews, reflecting consistent guest appreciation in Naroda, Ahmedabad.",
      ratingOutOf: '/ 5',
      reviewsCountLabel: '479 Google Reviews',
      viewProfileBtn: 'View on Google Maps',
      sliderLabel: 'Verified Profile Highlights',
      prevAria: 'Previous highlight card',
      nextAria: 'Next highlight card',
      highlights: [
        {
          id: 'bbc-rev-1',
          index: '01',
          title: '4.4-Star Google Rating',
          category: 'Google Business Profile',
          summary:
            "Trusted by local diners across Naroda with an established 4.4-star average across 479 Google Business Profile reviews.",
          verifiedDetail: '4.4 ★ Rating · 479 Google Reviews',
        },
        {
          id: 'bbc-rev-2',
          index: '02',
          title: 'Birthday & Anniversary Venue',
          category: 'Special Celebrations',
          summary:
            'Recognized in Naroda for hosting Birthday Parties, Anniversary Celebrations, and all types of milestone gatherings.',
          verifiedDetail: 'Birthday Parties · Anniversaries',
        },
        {
          id: 'bbc-rev-3',
          index: '03',
          title: 'Nine Food & Beverage Categories',
          category: 'Cafe & Restaurant Menu',
          summary:
            'Offering Pizza, Burgers, Sandwiches, Thick Shakes, Maggi, Pasta, Frankie, Chinese / Fast Food, and Coffee & Mocktails.',
          verifiedDetail: 'Freshly Prepared · Dine-in & Takeaway',
        },
        {
          id: 'bbc-rev-4',
          index: '04',
          title: 'Open Daily 10 AM – 11 PM',
          category: 'Every-Day Reliability',
          summary:
            'Consistent opening hours every single day from 10:00 AM to 11:00 PM for morning coffee through evening dinner.',
          verifiedDetail: 'Every day · 10:00 AM – 11:00 PM',
        },
        {
          id: 'bbc-rev-5',
          index: '05',
          title: 'Prime Naroda Location',
          category: 'Pearl Villa & Plaza',
          summary:
            'Easy-to-reach address at 325, Pearl Villa and Plaza, Near Shalby Hospital, Naroda, Ahmedabad 382350.',
          verifiedDetail: 'Near Shalby Hospital · Naroda',
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions · Black Bird's Cafe",
      headline: 'Helpful Information Before You Visit',
      subhead:
        'Verified answers regarding opening hours, dining services, celebration bookings, food categories, and location in Naroda.',
      items: [
        {
          id: 'faq-hours',
          question: "What are Black Bird's Cafe opening hours?",
          answer:
            "Black Bird's Cafe is open every day of the week from 10:00 AM to 11:00 PM.",
        },
        {
          id: 'faq-services',
          question: 'Which dining services are available?',
          answer:
            "We offer both Dine-in and Takeaway services for all food and beverage categories.",
        },
        {
          id: 'faq-celebrations',
          question: 'Can we book Birthday Parties or Anniversary Celebrations?',
          answer:
            'Yes. We host Birthday Parties, Anniversary Celebrations, and all types of celebrations. Call +91 93166 76958 or message us on WhatsApp to plan your gathering.',
        },
        {
          id: 'faq-menu',
          question: 'What food and drink categories are served?',
          answer:
            'Our cafe categories include Pizza, Burgers, Sandwiches, Thick Shakes, Maggi, Pasta, Frankie, Chinese / Fast Food, and Coffee & Mocktails.',
        },
        {
          id: 'faq-location',
          question: "Where is Black Bird's Cafe located in Ahmedabad?",
          answer:
            '325, Pearl Villa and Plaza, Near Shalby Hospital, Naroda, Ahmedabad, Gujarat 382350.',
        },
      ],
    },
    reservation: {
      eyebrow: 'Table & Celebration Inquiry',
      headline: 'Plan Your Visit or Celebration',
      description:
        "Book a casual table or inquire about Birthday Parties, Anniversary Celebrations, and group gatherings at Black Bird's Cafe in Naroda.",
      hoursTitle: 'Opening Hours',
      hoursSub: 'Every day, 10:00 AM – 11:00 PM (Dine-in & Takeaway)',
      deskTitle: 'Direct Cafe Desk',
      demoLabel: 'Direct Confirmation:',
      demoNote:
        "This inquiry preview helps prepare your booking summary. Click Call Now or Send via WhatsApp to confirm directly with Black Bird's Cafe.",
      previewTag: 'Inquiry Summary Ready',
      previewHeading: 'Send Your Request to Confirm',
      previewBody:
        'Send your prepared details directly via WhatsApp or call +91 93166 76958 for immediate confirmation.',
      guestNameLabel: 'Guest Name',
      phoneLabel: 'Phone Number',
      dateTimeLabel: 'Preferred Date & Time',
      occasionLabel: 'Occasion / Party Size',
      specialRequestLabel: 'Special Request',
      callBtnPrefix: 'Call',
      whatsappBtn: 'Send via WhatsApp',
      modifyBtn: 'Modify Inquiry Details',
      formTitle: 'Book a Table or Event',
      formTag: 'Naroda, Ahmedabad',
      nameInputLabel: 'Full Name *',
      namePlaceholder: 'Your name',
      phoneInputLabel: 'Mobile Number *',
      phonePlaceholder: '+91 93166 76958',
      dateInputLabel: 'Date *',
      timeInputLabel: 'Time',
      occasionInputLabel: 'Occasion / Guests',
      requestInputLabel: 'Celebration Notes or Takeaway Note (Optional)',
      requestPlaceholder:
        'Birthday setup, anniversary table, cake timing, or takeaway preference...',
      submitBtn: 'Prepare Inquiry',
      footerHint: 'For instant response, call +91 93166 76958.',
      occasionOptions: [
        'Dine-in · 2 Guests',
        'Dine-in · 4 Guests',
        'Birthday Party Celebration',
        'Anniversary Celebration',
        'Group Gathering (6+ Guests)',
        'Takeaway Order Inquiry',
      ],
      errors: {
        invalidName: 'Please enter your name (at least 2 characters).',
        invalidPhone: 'Please enter a valid 10-digit contact number.',
        invalidDate: 'Please choose your preferred date.',
      },
    },
    contact: {
      eyebrow: 'Location & Contact · Naroda',
      headline: "Visit Black Bird's Cafe in Ahmedabad",
      addressLabel: 'Address',
      addressValue:
        '325, Pearl Villa and Plaza, Near Shalby Hospital, Naroda, Ahmedabad, Gujarat 382350.',
      phoneLabel: 'Phone & WhatsApp',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Every day, 10:00 AM – 11:00 PM',
      servicesLabel: 'Services',
      servicesValue: 'Dine-in · Takeaway · Celebrations',
      callBtnPrefix: 'Call Now',
      directionsBtn: 'Get Directions',
      whatsappBtn: 'WhatsApp Inquiry',
      mapAmenities: 'Near Shalby Hospital · Pearl Villa & Plaza · Naroda',
      openMapsBtn: 'Open in Google Maps',
    },
    footer: {
      tagline:
        "Black Bird's Cafe — Cafe & Restaurant in Naroda, Ahmedabad serving Dine-in, Takeaway, Birthday Parties, and Anniversary Celebrations every day.",
      exploreHeading: 'Explore',
      locationHeading: 'Location & Contact',
      mapsBtn: 'Google Maps',
      rightsReserved: 'All rights reserved.',
      cityLine: 'Naroda, Ahmedabad · Open Daily 10:00 AM – 11:00 PM',
    },
    whatsapp: {
      ariaLabel: "Chat with Black Bird's Cafe on WhatsApp",
      hoverLabel: 'WhatsApp Inquiry',
      greeting:
        "Hello Black Bird's Cafe, I would like to inquire about a table, takeaway order, or celebration booking in Naroda.",
    },
  },
  gu: {
    documentTitle:
      "Black Bird's Cafe — નરોડા, અમદાવાદમાં કેફે અને રેસ્ટોરન્ટ",
    nav: {
      home: 'હોમ',
      about: 'અમારા વિશે',
      experience: 'અનુભવ',
      celebrations: 'સેલિબ્રેશન',
      menu: 'મેનુ',
      gallery: 'ગેલેરી',
      reviews: 'રિવ્યૂઝ',
      faq: 'પ્રશ્નો',
      contact: 'સંપર્ક',
      reserveCta: 'ટેબલ બુક કરો',
      languageLabel: 'ભાષા',
      openMenuAria: 'નેવિગેશન મેનુ ખોલો',
      closeMenuAria: 'નેવિગેશન મેનુ બંધ કરો',
      callLabel: 'કોલ કરો',
    },
    hero: {
      kickerCategory: 'કેફે અને રેસ્ટોરન્ટ',
      kickerLocation: 'નરોડા, અમદાવાદ',
      kickerHighlight: 'ડાઇન-ઇન અને ટેકઅવે',
      headline: 'સ્વાદિષ્ટ કેફે ફૂડ અને યાદગાર પળો',
      subhead:
        "નરોડામાં શેલ્બી હોસ્પિટલ પાસે, પર્લ વિલા એન્ડ પ્લાઝા ખાતે Black Bird's Cafe માં આપનું સ્વાગત છે. દરરોજ સવારે 10:00 થી રાત્રે 11:00 વાગ્યા સુધી તાજા પિઝા, થિક શેક, પાસ્તા અને ખાસ ઉજવણીઓનો આનંદ માણો.",
      exploreMenu: 'મેનુ જુઓ',
      contactUs: 'સંપર્ક કરો',
      ratingLabel: 'Google રેટિંગ',
      reviewsSuffix: 'રિવ્યૂઝ',
      hoursLabel: 'ખુલવાનો સમય',
      hoursValue: 'દરરોજ · 10:00 AM – 11:00 PM',
      servicesLabel: 'સેવાઓ',
      servicesValue: 'ડાઇન-ઇન અને ટેકઅવે',
      locationLabel: 'સરનામું',
      locationValue: 'પર્લ વિલા એન્ડ પ્લાઝા, નરોડા',
      scrollAria: "Black Bird's Cafe વિશે વધુ જુઓ",
    },
    about: {
      eyebrow: "Black Bird's Cafe વિશે · નરોડા",
      headline: 'જ્યાં ઉત્તમ સ્વાદ અને દરેક ઉજવણી સાથે મળે છે.',
      description:
        "અમદાવાદના નરોડામાં 325, પર્લ વિલા એન્ડ પ્લાઝા, શેલ્બી હોસ્પિટલ પાસે સ્થિત Black Bird's Cafe આરામદાયક વાતાવરણ અને 9 વિવિધ ફૂડ કેટેગરી સાથે આતિથ્ય પીરસે છે. દરરોજ સવારે 10:00 થી રાત્રે 11:00 સુધી પરિવાર, મિત્રો અને ઉજવણીઓ માટે આવકારદાયક સ્થળ.",
      pillars: [
        {
          index: '01',
          title: 'કેફે અને રેસ્ટોરન્ટ',
          detail:
            'તાજા પિઝા, બર્ગર, સેન્ડવિચ, થિક શેક, મેગી, પાસ્તા, ફ્રેન્કી, ચાઇનીઝ ફાસ્ટ ફૂડ, કોફી અને મોકટેલ્સ.',
        },
        {
          index: '02',
          title: 'ડાઇન-ઇન અને ટેકઅવે',
          detail:
            'અમારા નરોડા કેફેમાં આરામથી બેસીને ભોજન માણો અથવા તાજું પેકિંગ ટેકઅવે દ્વારા સાથે લઈ જાઓ.',
        },
        {
          index: '03',
          title: 'દરરોજ 10 AM – 11 PM',
          detail:
            'સવારની કોફીથી લઈને રાત્રિના ડિનર સુધી અઠવાડિયાના સાતેય દિવસ સતત સેવા.',
        },
        {
          index: '04',
          title: 'ઉજવણી માટે ખાસ સ્થળ',
          detail:
            'બર્થડે પાર્ટી, એનિવર્સરી સેલિબ્રેશન અને તમામ પ્રકારની ઉજવણીઓ માટે યોગ્ય વ્યવસ્થા.',
        },
      ],
      servicesHeading: 'ઉપલબ્ધ સેવાઓ',
      services: ['ડાઇન-ઇન', 'ટેકઅવે'],
      highlightsHeading: 'ખાસ ઉજવણી અને સુવિધાઓ',
      highlights: [
        'બર્થડે પાર્ટીઝ',
        'એનિવર્સરી સેલિબ્રેશન્સ',
        'તમામ પ્રકારના સેલિબ્રેશન્સ',
        'કેફે અને રેસ્ટોરન્ટ · નરોડા',
      ],
      imageCaption: "Black Bird's Cafe · નરોડા, અમદાવાદ",
      hoursShort: '10:00 AM – 11:00 PM',
    },
    experience: {
      eyebrow: 'કેફે અનુભવ · પર્લ વિલા એન્ડ પ્લાઝા',
      headline: 'આકર્ષક માહોલ. આરામદાયક સાંજ.',
      description:
        "મિત્રો સાથે કોફી અને થિક શેકની મુલાકાત હોય કે પરિવાર સાથે સાંજનું ભોજન, Black Bird's Cafe નરોડાના હૃદયમાં આધુનિક બ્લેક અને બર્ન્ટ ઓરેન્જ માહોલમાં શ્રેષ્ઠ અનુભવ આપે છે.",
      bookBtn: 'ટેબલ કે પાર્ટી બુક કરો',
      viewLocationBtn: 'Google Maps પર જુઓ',
      cardTitle: "Black Bird's એમ્બિયન્સ",
      insetTag: 'નરોડાનું પ્રિય સ્થળ',
      insetTitle: 'પર્લ વિલા એન્ડ પ્લાઝા',
      insetDesc:
        'શેલ્બી હોસ્પિટલ નજીક સરળતાથી પહોંચી શકાય તેવું લોકેશન, મિત્રો અને પરિવાર માટે યોગ્ય.',
      diningTitle: 'તાજું અને વિવિધતાસભર ફૂડ',
      diningDesc:
        'નવ લોકપ્રિય કેટેગરીમાં ડાઇન-ઇન અને ટેકઅવે માટે ગરમાગરમ વાનગીઓ.',
      hoursTitle: 'દૈનિક સમય',
      hoursDesc: 'દરરોજ સવારે 10:00 થી રાત્રે 11:00 વાગ્યા સુધી ખુલ્લું.',
      cardFooterLeft: '325, પર્લ વિલા એન્ડ પ્લાઝા · નરોડા',
    },
    celebrations: {
      eyebrow: 'સ્પેશિયલ સેલિબ્રેશન્સ · ખાસ ઉજવણી',
      headline: 'તમારી દરેક ખાસ પળની ઉજવણી અમારી સાથે',
      description:
        "નરોડામાં મિત્રો સાથે સરપ્રાઇઝ પાર્ટી હોય કે પરિવારની ખાસ ઉજવણી, Black Bird's Cafe દરેક અવસરને યાદગાર બનાવે છે.",
      planBtn: 'ઉજવણી માટે પૂછપરછ કરો',
      cards: [
        {
          id: 'birthday',
          index: '01',
          tag: 'ખુશીની પળો',
          title: 'બર્થડે પાર્ટીઝ',
          description:
            'પિઝા, થિક શેક, મોકટેલ્સ અને મનપસંદ વાનગીઓ સાથે પરિવાર અને મિત્રો સાથે યાદગાર બર્થડે પાર્ટીની ઉજવણી કરો.',
          detail: 'ગ્રુપ ડાઇન-ઇન · 10:00 AM – 11:00 PM',
        },
        {
          id: 'anniversary',
          index: '02',
          tag: 'યાદગાર સાંજ',
          title: 'એનિવર્સરી સેલિબ્રેશન્સ',
          description:
            'પ્રેમભર્યા માહોલમાં પાસ્તા, કોફી અને સુંદર ટેબલ સજાવટ સાથે એનિવર્સરીની ખાસ સાંજ ઉજવો.',
          detail: 'ટેબલ બુકિંગ પૂછપરછ ઉપલબ્ધ',
        },
        {
          id: 'all-celebrations',
          index: '03',
          tag: 'દરેક પ્રસંગ',
          title: 'તમામ પ્રકારના સેલિબ્રેશન્સ',
          description:
            'ફેરવેલ, ફેમિલી ગેટ-ટુગેધર કે ગ્રુપ મીટઅપ — દરેક પ્રસંગ માટે અમારું કેફે હંમેશા આવકારે છે.',
          detail: 'નરોડા, અમદાવાદ · +91 93166 76958',
        },
      ],
    },
    menu: {
      eyebrow: "ફૂડ કેટેગરીઝ અને મેનુ · Black Bird's Cafe",
      headline: 'અમારી નવ કેફે કેટેગરીઝ જુઓ',
      noticeStrong: 'અસલ મેનુ માળખું:',
      noticeBody:
        "નીચે Black Bird's Cafe ની તમામ 9 કેટેગરી ગોઠવવામાં આવી છે. અસલ મેનુ ફોટો અપલોડ થયા બાદ તેના પરથી સાચા નામ અને ભાવ અહીં ઉમેરાશે (કોઈ અંદાજિત વાનગી કે ભાવ ઉમેર્યા નથી).",
      categoriesOverviewLabel: 'ઝડપી કેટેગરી પસંદગી',
      slotsStatusNote: 'અપલોડ કરેલ મેનુ ફોટો માટે તૈયાર',
      categories: {
        pizza: {
          name: 'Pizza (પિઝા)',
          subtitle: 'કેટેગરી 01 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · પિઝા વિભાગ",
          items: {
            'pizza-01': {
              title: 'પિઝા મેનુ આઇટમ્સ (મેનુ ફોટોમાંથી)',
              description:
                'અસલ પિઝા મેનુ ફોટો અપલોડ થતાં જ સાચા નામ અને ભાવ અહીં દર્શાવાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'pizza-02': {
              title: 'ક્લાસિક અને સ્પેશિયલ પિઝા',
              description:
                'તમારા મેનુ કાર્ડ મુજબ વધારાની પિઝા વાનગીઓ ઉમેરવા માટે તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
        burgers: {
          name: 'Burgers (બર્ગર)',
          subtitle: 'કેટેગરી 02 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · બર્ગર વિભાગ",
          items: {
            'burgers-01': {
              title: 'બર્ગર મેનુ આઇટમ્સ (મેનુ ફોટોમાંથી)',
              description:
                'બર્ગર મેનુ ફોટો અપલોડ થતાં જ સાચા બર્ગર નામ અને ભાવ અહીં દેખાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'burgers-02': {
              title: 'સિગ્નેચર બર્ગર સ્લોટ',
              description:
                'તમારા અસલ મેનુ કાર્ડ મુજબ બર્ગરની વિગતો દર્શાવવા તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
        sandwiches: {
          name: 'Sandwiches (સેન્ડવિચ)',
          subtitle: 'કેટેગરી 03 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · સેન્ડવિચ વિભાગ",
          items: {
            'sandwiches-01': {
              title: 'સેન્ડવિચ મેનુ આઇટમ્સ (મેનુ ફોટોમાંથી)',
              description:
                'મેનુ ફોટો અપલોડ કર્યા પછી ગ્રિલ્ડ અને ક્લબ સેન્ડવિચના ચોક્કસ ભાવ અહીં ઉમેરાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'sandwiches-02': {
              title: 'ગ્રિલ્ડ અને ક્લબ સેન્ડવિચ સ્લોટ',
              description: 'અસલ મેનુ મુજબ સેન્ડવિચની વિગતો માટે તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
        'thick-shakes': {
          name: 'Thick Shakes (થિક શેક)',
          subtitle: 'કેટેગરી 04 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · થિક શેક વિભાગ",
          items: {
            'shakes-01': {
              title: 'થિક શેક આઇટમ્સ (મેનુ ફોટોમાંથી)',
              description:
                'મેનુ ફોટો અપલોડ થયા બાદ તમામ થિક શેક ફ્લેવર્સ અને ભાવ અહીં ઉમેરાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'shakes-02': {
              title: 'સ્પેશિયલ થિક શેક સ્લોટ',
              description: 'તમારા બેવરેજ મેનુ મુજબ વિગતો ઉમેરવા તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
        maggi: {
          name: 'Maggi (મેગી)',
          subtitle: 'કેટેગરી 05 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · મેગી વિભાગ",
          items: {
            'maggi-01': {
              title: 'મેગી વેરાયટી (મેનુ ફોટોમાંથી)',
              description:
                'મેગી મેનુ ફોટો અપલોડ કર્યા પછી અસલ નામ અને ભાવ અહીં દર્શાવાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'maggi-02': {
              title: 'સ્પેશિયલ કેફે મેગી સ્લોટ',
              description: 'મેનુ કાર્ડ મુજબની મેગી વાનગીઓ માટે તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
        pasta: {
          name: 'Pasta (પાસ્તા)',
          subtitle: 'કેટેગરી 06 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · પાસ્તા વિભાગ",
          items: {
            'pasta-01': {
              title: 'પાસ્તા મેનુ આઇટમ્સ (મેનુ ફોટોમાંથી)',
              description:
                'પાસ્તા મેનુ ફોટો અપલોડ થતાં જ ચોક્કસ સોસ અને ભાવ અહીં ઉમેરાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'pasta-02': {
              title: 'બેક્ડ અને સોસી પાસ્તા સ્લોટ',
              description: 'અસલ મેનુમાંથી પાસ્તાની વાનગીઓ માટે તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
        frankie: {
          name: 'Frankie (ફ્રેન્કી)',
          subtitle: 'કેટેગરી 07 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · ફ્રેન્કી વિભાગ",
          items: {
            'frankie-01': {
              title: 'ફ્રેન્કી મેનુ આઇટમ્સ (મેનુ ફોટોમાંથી)',
              description:
                'ફ્રેન્કી મેનુ ફોટો અપલોડ થતાં જ અસલ ફ્રેન્કી અને ભાવ અહીં દેખાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'frankie-02': {
              title: 'લોડેડ ફ્રેન્કી રોલ્સ સ્લોટ',
              description: 'મેનુ કાર્ડ મુજબ ફ્રેન્કીના પ્રકારો માટે તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
        chinese: {
          name: 'Chinese / Fast Food',
          subtitle: 'કેટેગરી 08 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · ચાઇનીઝ અને ફાસ્ટ ફૂડ",
          items: {
            'chinese-01': {
              title: 'ચાઇનીઝ અને ફાસ્ટ ફૂડ (મેનુ ફોટોમાંથી)',
              description:
                'મેનુ ફોટો અપલોડ થયા બાદ ચાઇનીઝ અને ફાસ્ટ ફૂડના અસલ ભાવ અહીં ઉમેરાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'chinese-02': {
              title: 'નૂડલ્સ અને સ્ટાર્ટર્સ સ્લોટ',
              description: 'તમારા મેનુ કાર્ડ મુજબ વિગતો દર્શાવવા તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
        'coffee-mocktails': {
          name: 'Coffee & Mocktails',
          subtitle: 'કેટેગરી 09 · અસલ મેનુ ફોટો બાકી',
          imageCaption: "Black Bird's Cafe · કોફી અને મોકટેલ્સ",
          items: {
            'coffee-01': {
              title: 'કોફી અને મોકટેલ્સ (મેનુ ફોટોમાંથી)',
              description:
                'બેવરેજ મેનુ ફોટો અપલોડ થયા બાદ ચોક્કસ કોફી અને મોકટેલ ભાવ ઉમેરાશે.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ચોક્કસ મેનુ વિગત માટે',
            },
            'coffee-02': {
              title: 'હોટ કોફી અને મોકટેલ સ્લોટ',
              description: 'મેનુ કાર્ડ મુજબ પીણાંની યાદી માટે તૈયાર.',
              priceLabel: '₹ — મેનુ ફોટો',
              note: 'ડાઇન-ઇન અને ટેકઅવે',
            },
          },
        },
      },
    },
    gallery: {
      eyebrow: "ફોટો ગેલેરી · Black Bird's Cafe",
      headline: 'કેફે વાતાવરણ, ફૂડ અને સેલિબ્રેશન્સ',
      subhead:
        "નરોડામાં Black Bird's Cafe ના અસલ ઇન્ટિરિયર, સ્વાદિષ્ટ વાનગીઓ અને સેલિબ્રેશન ડેકોરના ફોટોગ્રાફ્સ જુઓ. ફુલસ્ક્રીનમાં જોવા કોઈપણ ફોટો પર ક્લિક કરો.",
      photographsSuffix: 'અસલ ફોટોઝ',
      filters: {
        all: 'બધા',
        ambience: 'કેફે અને માહોલ',
        food: 'ફૂડ અને પીણાં',
        celebrations: 'સેલિબ્રેશન્સ',
      },
      wideHeading: 'મુખ્ય કેફે અને ડાઇનિંગ ફોટોઝ',
      wideCountSuffix: 'ફોટોઝ',
      squareHeading: 'ફૂડ, ઇન્ટિરિયર અને સેલિબ્રેશન ગેલેરી',
      squareCountSuffix: 'ફોટોઝ',
      items: {
        'bbc-wide-1': {
          title: "Black Bird's Cafe બ્રિક વોલ અને લાઉન્જ",
          caption: "Black Bird's Cafe · નરોડામાં સિગ્નેચર બ્રિક વોલ અને આરામદાયક સોફા બેઠક",
        },
        'bbc-wide-2': {
          title: 'બ્લેક એન્ડ ગોલ્ડ બર્થડે રિંગ સેટઅપ',
          caption: "Black Bird's Cafe · બર્થડે પાર્ટી માટે બલૂન આર્ચ અને ગ્રીનરી ડેકોર",
        },
        'bbc-wide-3': {
          title: 'તાજો ચીઝી પિઝા',
          caption: "Black Bird's Cafe · ગરમાગરમ અને ક્રિસ્પી ગોલ્ડન ક્રસ્ટ ચીઝ પિઝા",
        },
        'bbc-wide-4': {
          title: 'રોઝ-પેટલ અને કેન્ડલલાઇટ ટેબલ',
          caption: "Black Bird's Cafe · એનિવર્સરી ઉજવણી માટે ખાસ હાર્ટ રોઝ-પેટલ ડેકોર",
        },
        'bbc-wide-5': {
          title: 'કેન્ડલલાઇટ ગ્રિલ્ડ સેન્ડવિચ પ્લેટર',
          caption: "Black Bird's Cafe · ખાસ સાંજની ઉજવણી માટે ક્રિસ્પી ગ્રિલ્ડ સેન્ડવિચ",
        },
        'bbc-sq-1': {
          title: "Black Bird's Cafe ગ્લાસ એન્ટ્રન્સ",
          caption: "Black Bird's Cafe · નરોડામાં કેફેના લોગો સાથેનું પ્રવેશદ્વાર",
        },
        'bbc-sq-2': {
          title: 'બ્રિક વોલ અને એડિસન લાઇટ્સ',
          caption: "Black Bird's Cafe · વોર્મ લાઇટિંગ સાથેની આકર્ષક બ્રિક વોલ",
        },
        'bbc-sq-3': {
          title: 'ઇવનિંગ આઉટડોર કોર્ટયાર્ડ',
          caption: "Black Bird's Cafe · સાંજની રોશનીમાં આઉટડોર બેઠક વ્યવસ્થા",
        },
        'bbc-sq-4': {
          title: 'કોઝી લાઉન્જ અને ગ્રીનરી સીલિંગ',
          caption: "Black Bird's Cafe · આરામદાયક સોફા અને સુંદર રોપ પાર્ટીશન",
        },
        'bbc-sq-5': {
          title: 'ઇનડોર સેલિબ્રેશન કોર્નર',
          caption: "Black Bird's Cafe · મિત્રો અને પરિવાર માટે ખાસ કોર્નર સીટિંગ",
        },
        'bbc-sq-6': {
          title: 'ક્રીમી પાસ્તા અને ચોકો ડેઝર્ટ',
          caption: "Black Bird's Cafe · કેફે ટેબલ પર તાજા પાસ્તા અને ચોકલેટ મટકા",
        },
        'bbc-sq-7': {
          title: 'ચોકલેટ થિક શેક અને ગાર્લિક બ્રેડ',
          caption: "Black Bird's Cafe · રિચ ચોકલેટ શેક, ગાર્લિક બ્રેડ અને સેન્ડવિચ",
        },
        'bbc-sq-8': {
          title: 'લોડેડ કેફે બર્ગર અને ફ્રાઇસ',
          caption: "Black Bird's Cafe · ક્રિસ્પી ફ્રેન્ચ ફ્રાઇસ સાથે સિગ્નેચર બર્ગર",
        },
        'bbc-sq-9': {
          title: 'સ્મોકી અનિયન અને ચીઝ પિઝા',
          caption: "Black Bird's Cafe · મેલ્ટેડ ચીઝ અને અનિયન ટોપિંગ પિઝા",
        },
        'bbc-sq-10': {
          title: 'ગોલ્ડન કોર્ન ચીઝ સેન્ડવિચ',
          caption: "Black Bird's Cafe · ડબલ લેયર્ડ ગ્રિલ્ડ કોર્ન ચીઝ ટોસ્ટ",
        },
        'bbc-sq-11': {
          title: 'ક્લબ સેન્ડવિચ અને ફ્રાઇસ',
          caption: "Black Bird's Cafe · ક્રિસ્પી ક્લબ સેન્ડવિચ અને સીઝન્ડ ફ્રાઇસ",
        },
        'bbc-sq-12': {
          title: 'હોટ સિરામિક કપ બ્રૂ',
          caption: "Black Bird's Cafe · ખાસ સિરામિક કપમાં તાજી કોફી",
        },
        'bbc-sq-13': {
          title: 'રેડ એન્ડ ગોલ્ડ બર્થડે લાઉન્જ',
          caption: "Black Bird's Cafe · કસ્ટમ ફોઇલ લેટર્સ અને બલૂન્સ સાથે બર્થડે ડેકોર",
        },
        'bbc-sq-14': {
          title: 'સિલ્વર કેનોપી કેક સેલિબ્રેશન',
          caption: "Black Bird's Cafe · નિયોન હેપ્પી બર્થડે કેનોપી અને કેક ટેબલ",
        },
        'bbc-sq-15': {
          title: 'કેન્ડલલાઇટ રોઝ-પેટલ વોકવે',
          caption: "Black Bird's Cafe · બ્લેક અને યલો બર્થડે આર્ચ સાથે ગુલાબની પાંખડીઓ",
        },
        'bbc-sq-16': {
          title: 'પેસ્ટલ અને ગોલ્ડ બર્થડે આર્ચ',
          caption: "Black Bird's Cafe · નિયોન બર્થડે બેકડ્રોપ અને સોફા બેઠક",
        },
        'bbc-sq-17': {
          title: 'ક્રિમસન અને બ્લેક પાર્ટી બૂથ',
          caption: "Black Bird's Cafe · બલૂન સીલિંગ અને રોઝ-પેટલ પાર્ટી સેટઅપ",
        },
        'bbc-sq-18': {
          title: 'રૂબી હાર્ટ બલૂન સેટઅપ',
          caption: "Black Bird's Cafe · ખાસ ઉજવણી માટે રેડ હાર્ટ બલૂન આર્ચ",
        },
        'bbc-sq-19': {
          title: 'પ્રાઇવેટ સેલિબ્રેશન કેનોપી',
          caption: "Black Bird's Cafe · રેડ, વ્હાઇટ અને બ્લેક બલૂન પાર્ટી એરિયા",
        },
        'bbc-sq-20': {
          title: 'ગોલ્ડન પર્લ ઇવેન્ટ ડેકોર',
          caption: "Black Bird's Cafe · વ્હાઇટ, સિલ્વર અને ગોલ્ડ બલૂન ડેકોરેશન",
        },
      },
      closeLightboxAria: 'ગેલેરી પ્રિવ્યૂ બંધ કરો',
      prevImageAria: 'પાછલી ફ્રેમ',
      nextImageAria: 'આગલી ફ્રેમ',
    },
    reviews: {
      eyebrow: 'Google બિઝનેસ પ્રોફાઇલ · પ્રમાણિત રેટિંગ',
      headline: '479 મહેમાનો દ્વારા 4.4 સ્ટાર રેટિંગ',
      description:
        "Black Bird's Cafe ને Google બિઝનેસ પ્રોફાઇલ પર 479 રિવ્યૂઝમાંથી 4.4 સ્ટાર રેટિંગ પ્રાપ્ત છે.",
      ratingOutOf: '/ 5',
      reviewsCountLabel: '479 Google રિવ્યૂઝ',
      viewProfileBtn: 'Google Maps પર જુઓ',
      sliderLabel: 'પ્રમાણિત વિશેષતાઓ',
      prevAria: 'પાછલું કાર્ડ',
      nextAria: 'આગલું કાર્ડ',
      highlights: [
        {
          id: 'bbc-rev-1',
          index: '01',
          title: '4.4-સ્ટાર Google રેટિંગ',
          category: 'Google બિઝનેસ પ્રોફાઇલ',
          summary:
            'નરોડાના મહેમાનો તરફથી 479 Google રિવ્યૂઝ સાથે મજબૂત 4.4 સ્ટાર સરેરાશ રેટિંગ.',
          verifiedDetail: '4.4 ★ રેટિંગ · 479 Google રિવ્યૂઝ',
        },
        {
          id: 'bbc-rev-2',
          index: '02',
          title: 'બર્થડે અને એનિવર્સરી સ્થળ',
          category: 'સ્પેશિયલ સેલિબ્રેશન્સ',
          summary:
            'બર્થડે પાર્ટીઝ, એનિવર્સરી સેલિબ્રેશન્સ અને તમામ પ્રકારની ઉજવણીઓ માટે નરોડામાં જાણીતું.',
          verifiedDetail: 'બર્થડે પાર્ટીઝ · એનિવર્સરી',
        },
        {
          id: 'bbc-rev-3',
          index: '03',
          title: 'નવ ફૂડ અને બેવરેજ કેટેગરી',
          category: 'કેફે અને રેસ્ટોરન્ટ મેનુ',
          summary:
            'પિઝા, બર્ગર, સેન્ડવિચ, થિક શેક, મેગી, પાસ્તા, ફ્રેન્કી, ચાઇનીઝ, કોફી અને મોકટેલ્સ.',
          verifiedDetail: 'ડાઇન-ઇન અને ટેકઅવે',
        },
        {
          id: 'bbc-rev-4',
          index: '04',
          title: 'દરરોજ 10 AM – 11 PM ખુલ્લું',
          category: 'દૈનિક સમય',
          summary:
            'સવારે 10:00 થી રાત્રે 11:00 સુધી દરરોજ નિયમિત કેફે અને રેસ્ટોરન્ટ સેવા.',
          verifiedDetail: 'દરરોજ · 10:00 AM – 11:00 PM',
        },
        {
          id: 'bbc-rev-5',
          index: '05',
          title: 'નરોડાનું સરળ લોકેશન',
          category: 'પર્લ વિલા એન્ડ પ્લાઝા',
          summary:
            '325, પર્લ વિલા એન્ડ પ્લાઝા, શેલ્બી હોસ્પિટલ પાસે, નરોડા, અમદાવાદ 382350.',
          verifiedDetail: 'શેલ્બી હોસ્પિટલ નજીક · નરોડા',
        },
      ],
    },
    faq: {
      eyebrow: "વારંવાર પૂછાતા પ્રશ્નો · Black Bird's Cafe",
      headline: 'મુલાકાત પહેલાંની ઉપયોગી માહિતી',
      subhead:
        'કેફેના સમય, ડાઇન-ઇન અને ટેકઅવે, સેલિબ્રેશન બુકિંગ, મેનુ કેટેગરી અને સરનામા વિશે સ્પષ્ટ જવાબો.',
      items: [
        {
          id: 'faq-hours',
          question: "Black Bird's Cafe ખુલવાનો સમય શું છે?",
          answer:
            "Black Bird's Cafe અઠવાડિયાના તમામ દિવસોમાં સવારે 10:00 થી રાત્રે 11:00 વાગ્યા સુધી ખુલ્લું રહે છે.",
        },
        {
          id: 'faq-services',
          question: 'કઈ સેવાઓ ઉપલબ્ધ છે?',
          answer:
            'તમામ ફૂડ અને બેવરેજ માટે ડાઇન-ઇન અને ટેકઅવે બંને સેવાઓ ઉપલબ્ધ છે.',
        },
        {
          id: 'faq-celebrations',
          question: 'શું અહીં બર્થડે કે એનિવર્સરી પાર્ટી બુક કરી શકાય છે?',
          answer:
            'હા. અહીં બર્થડે પાર્ટીઝ, એનિવર્સરી સેલિબ્રેશન્સ અને તમામ પ્રકારના સેલિબ્રેશન્સ યોજાય છે. બુકિંગ માટે +91 93166 76958 પર કોલ અથવા WhatsApp કરો.',
        },
        {
          id: 'faq-menu',
          question: 'કેફેમાં કઈ ફૂડ કેટેગરીઝ મળે છે?',
          answer:
            'અહીં પિઝા, બર્ગર, સેન્ડવિચ, થિક શેક, મેગી, પાસ્તા, ફ્રેન્કી, ચાઇનીઝ / ફાસ્ટ ફૂડ, અને કોફી તથા મોકટેલ્સ ઉપલબ્ધ છે.',
        },
        {
          id: 'faq-location',
          question: "અમદાવાદમાં Black Bird's Cafe ક્યાં આવેલું છે?",
          answer:
            '325, પર્લ વિલા એન્ડ પ્લાઝા, શેલ્બી હોસ્પિટલ પાસે, નરોડા, અમદાવાદ, ગુજરાત 382350.',
        },
      ],
    },
    reservation: {
      eyebrow: 'ટેબલ અને સેલિબ્રેશન પૂછપરછ',
      headline: 'તમારી મુલાકાત કે ઉજવણી બુક કરો',
      description:
        "નરોડામાં Black Bird's Cafe ખાતે ટેબલ રિઝર્વેશન, બર્થડે પાર્ટી, એનિવર્સરી સેલિબ્રેશન કે ગ્રુપ બુકિંગ માટે પૂછપરછ મોકલો.",
      hoursTitle: 'ખુલવાનો સમય',
      hoursSub: 'દરરોજ સવારે 10:00 થી રાત્રે 11:00 (ડાઇન-ઇન અને ટેકઅવે)',
      deskTitle: 'ડાયરેક્ટ કેફે ડેસ્ક',
      demoLabel: 'સીધી પુષ્ટિ:',
      demoNote:
        "આ ફોર્મ તમારી પૂછપરછની વિગતો તૈયાર કરે છે. તાત્કાલિક કન્ફર્મેશન માટે Call Now અથવા WhatsApp પર મોકલો બટન પર ક્લિક કરો.",
      previewTag: 'પૂછપરછ વિગત તૈયાર છે',
      previewHeading: 'કન્ફર્મ કરવા માટે વિગત મોકલો',
      previewBody:
        'તમારી વિગતો WhatsApp દ્વારા મોકલો અથવા +91 93166 76958 પર કોલ કરીને સીધું કન્ફર્મ કરો.',
      guestNameLabel: 'મહેમાનનું નામ',
      phoneLabel: 'ફોન નંબર',
      dateTimeLabel: 'તારીખ અને સમય',
      occasionLabel: 'પ્રસંગ / મહેમાનો',
      specialRequestLabel: 'ખાસ વિનંતી',
      callBtnPrefix: 'કોલ કરો',
      whatsappBtn: 'WhatsApp પર મોકલો',
      modifyBtn: 'વિગતો બદલો',
      formTitle: 'ટેબલ કે ઇવેન્ટ બુક કરો',
      formTag: 'નરોડા, અમદાવાદ',
      nameInputLabel: 'પૂરું નામ *',
      namePlaceholder: 'તમારું નામ',
      phoneInputLabel: 'મોબાઇલ નંબર *',
      phonePlaceholder: '+91 93166 76958',
      dateInputLabel: 'તારીખ *',
      timeInputLabel: 'સમય',
      occasionInputLabel: 'પ્રસંગ / મહેમાનો',
      requestInputLabel: 'સેલિબ્રેશન અથવા ખાસ નોંધ (વૈકલ્પિક)',
      requestPlaceholder: 'બર્થડે સજાવટ, એનિવર્સરી ટેબલ, કેક સમય...',
      submitBtn: 'પૂછપરછ તૈયાર કરો',
      footerHint: 'તાત્કાલિક મદદ માટે +91 93166 76958 પર કોલ કરો.',
      occasionOptions: [
        'ડાઇન-ઇન · 2 મહેમાનો',
        'ડાઇન-ઇન · 4 મહેમાનો',
        'બર્થડે પાર્ટી સેલિબ્રેશન',
        'એનિવર્સરી સેલિબ્રેશન',
        'ગ્રુપ ગેધરિંગ (6+ મહેમાનો)',
        'ટેકઅવે ઓર્ડર પૂછપરછ',
      ],
      errors: {
        invalidName: 'કૃપા કરીને તમારું નામ દાખલ કરો (ઓછામાં ઓછા 2 અક્ષરો).',
        invalidPhone: 'કૃપા કરીને માન્ય 10-અંકનો મોબાઇલ નંબર દાખલ કરો.',
        invalidDate: 'કૃપા કરીને તારીખ પસંદ કરો.',
      },
    },
    contact: {
      eyebrow: 'લોકેશન અને સંપર્ક · નરોડા',
      headline: "અમદાવાદમાં Black Bird's Cafe ની મુલાકાત લો",
      addressLabel: 'સરનામું',
      addressValue:
        '325, પર્લ વિલા એન્ડ પ્લાઝા, શેલ્બી હોસ્પિટલ પાસે, નરોડા, અમદાવાદ, ગુજરાત 382350.',
      phoneLabel: 'ફોન અને WhatsApp',
      hoursLabel: 'ખુલવાનો સમય',
      hoursValue: 'દરરોજ, સવારે 10:00 – રાત્રે 11:00',
      servicesLabel: 'સેવાઓ',
      servicesValue: 'ડાઇન-ઇન · ટેકઅવે · સેલિબ્રેશન્સ',
      callBtnPrefix: 'કોલ કરો',
      directionsBtn: 'રસ્તો જુઓ',
      whatsappBtn: 'WhatsApp પૂછપરછ',
      mapAmenities: 'શેલ્બી હોસ્પિટલ પાસે · પર્લ વિલા એન્ડ પ્લાઝા · નરોડા',
      openMapsBtn: 'Google Maps માં ખોલો',
    },
    footer: {
      tagline:
        "Black Bird's Cafe — નરોડા, અમદાવાદમાં ડાઇન-ઇન, ટેકઅવે, બર્થડે પાર્ટીઝ અને એનિવર્સરી સેલિબ્રેશન્સ માટેનું વિશ્વસનીય કેફે અને રેસ્ટોરન્ટ.",
      exploreHeading: 'એક્સપ્લોર',
      locationHeading: 'લોકેશન અને સંપર્ક',
      mapsBtn: 'Google Maps',
      rightsReserved: 'સર્વ હક સ્વાધીન.',
      cityLine: 'નરોડા, અમદાવાદ · દરરોજ 10:00 AM – 11:00 PM',
    },
    whatsapp: {
      ariaLabel: "WhatsApp પર Black Bird's Cafe સાથે વાત કરો",
      hoverLabel: 'WhatsApp પૂછપરછ',
      greeting:
        "નમસ્તે Black Bird's Cafe, હું નરોડામાં ટેબલ, ટેકઅવે અથવા સેલિબ્રેશન બુકિંગ વિશે પૂછપરછ કરવા માંગુ છું.",
    },
  },
  hi: {
    documentTitle:
      "Black Bird's Cafe — नरोदा, अहमदाबाद में कैफ़े और रेस्टोरेंट",
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      experience: 'अनुभव',
      celebrations: 'सेलिब्रेशन',
      menu: 'मेनू',
      gallery: 'गैलरी',
      reviews: 'रिव्यूज़',
      faq: 'सवाल-जवाब',
      contact: 'संपर्क',
      reserveCta: 'टेबल बुक करें',
      languageLabel: 'भाषा',
      openMenuAria: 'नेविगेशन मेनू खोलें',
      closeMenuAria: 'नेविगेशन मेनू बंद करें',
      callLabel: 'कॉल करें',
    },
    hero: {
      kickerCategory: 'कैफ़े और रेस्टोरेंट',
      kickerLocation: 'नरोदा, अहमदाबाद',
      kickerHighlight: 'डाइन-इन और टेकअवे',
      headline: 'बेहतरीन कैफ़े स्वाद और यादगार पल',
      subhead:
        "नरोदा में शेलबी हॉस्पिटल के पास, पर्ल विला एंड प्लाज़ा स्थित Black Bird's Cafe में आपका स्वागत है। हर दिन सुबह 10:00 से रात 11:00 बजे तक ताज़ा पिज़्ज़ा, थिक शेक, पास्ता और खास सेलिब्रेशन का आनंद लें।",
      exploreMenu: 'मेनू देखें',
      contactUs: 'संपर्क करें',
      ratingLabel: 'Google रेटिंग',
      reviewsSuffix: 'रिव्यूज़',
      hoursLabel: 'खुलने का समय',
      hoursValue: 'हर दिन · 10:00 AM – 11:00 PM',
      servicesLabel: 'सेवाएं',
      servicesValue: 'डाइन-इन और टेकअवे',
      locationLabel: 'पता',
      locationValue: 'पर्ल विला एंड प्लाज़ा, नरोदा',
      scrollAria: "Black Bird's Cafe के बारे में पढ़ें",
    },
    about: {
      eyebrow: "Black Bird's Cafe के बारे में · नरोदा",
      headline: 'जहाँ शानदार स्वाद और हर जश्न एक साथ मिलते हैं।',
      description:
        "अहमदाबाद के नरोदा में 325, पर्ल विला एंड प्लाज़ा, शेलबी हॉस्पिटल के पास स्थित Black Bird's Cafe आरामदायक माहौल और 9 लोकप्रिय फ़ूड कैटेगरी के साथ आपका स्वागत करता है। हर दिन सुबह 10:00 से रात 11:00 बजे तक डाइन-इन, टेकअवे और खास सेलिब्रेशन के लिए उपयुक्त स्थान।",
      pillars: [
        {
          index: '01',
          title: 'कैफ़े और रेस्टोरेंट',
          detail:
            'ताज़ा पिज़्ज़ा, बर्गर, सैंडविच, थिक शेक, मैगी, पास्ता, फ्रैंकी, चाइनीज़ फ़ास्ट फ़ूड, कॉफ़ी और मॉकटेल्स।',
        },
        {
          index: '02',
          title: 'डाइन-इन और टेकअवे',
          detail:
            'हमारे नरोदा कैफ़े में आराम से बैठकर भोजन का आनंद लें या ताज़ा पैक टेकअवे ऑर्डर साथ ले जाएं।',
        },
        {
          index: '03',
          title: 'हर दिन 10 AM – 11 PM',
          detail:
            'सुबह 10:00 बजे की कॉफ़ी से लेकर रात 11:00 बजे के डिनर तक सप्ताह के सातों दिन सेवा।',
        },
        {
          index: '04',
          title: 'हर जश्न के लिए तैयार',
          detail:
            'बर्थडे पार्टी, एनिवर्सरी सेलिब्रेशन और हर तरह के खास अवसरों के लिए शानदार व्यवस्था।',
        },
      ],
      servicesHeading: 'उपलब्ध सेवाएं',
      services: ['डाइन-इन', 'टेकअवे'],
      highlightsHeading: 'सेलिब्रेशन और मुख्य विशेषताएं',
      highlights: [
        'बर्थडे पार्टीज़',
        'एनिवर्सरी सेलिब्रेशन्स',
        'सभी प्रकार के सेलिब्रेशन',
        'कैफ़े और रेस्टोरेंट · नरोदा',
      ],
      imageCaption: "Black Bird's Cafe · नरोदा, अहमदाबाद",
      hoursShort: '10:00 AM – 11:00 PM',
    },
    experience: {
      eyebrow: 'कैफ़े अनुभव · पर्ल विला एंड प्लाज़ा',
      headline: 'सुकून भरा माहौल। यादगार शामें।',
      description:
        "दोस्तों के साथ कॉफ़ी व थिक शेक की मुलाक़ात हो या परिवार के साथ रात का डिनर, Black Bird's Cafe नरोदा में अपने खास मैट-ब्लैक और बर्नट ऑरेंज अंदाज के साथ बेहतरीन माहौल देता है।",
      bookBtn: 'टेबल या पार्टी बुक करें',
      viewLocationBtn: 'Google Maps पर देखें',
      cardTitle: "Black Bird's एम्बिएंस",
      insetTag: 'नरोदा का पसंदीदा कैफ़े',
      insetTitle: 'पर्ल विला एंड प्लाज़ा',
      insetDesc:
        'शेलबी हॉस्पिटल के पास आसान पहुँच के साथ रोज़ाना और ग्रुप सेलिब्रेशन के लिए उपयुक्त।',
      diningTitle: 'ताज़ा और विविध मेन्यू',
      diningDesc:
        'नौ लोकप्रिय फ़ूड व बेवरेज कैटेगरी डाइन-इन और टेकअवे दोनों के लिए ताज़ा तैयार।',
      hoursTitle: 'दैनिक समय',
      hoursDesc: 'हर दिन सुबह 10:00 से रात 11:00 बजे तक खुला।',
      cardFooterLeft: '325, पर्ल विला एंड प्लाज़ा · नरोदा',
    },
    celebrations: {
      eyebrow: 'स्पेशल सेलिब्रेशन्स · खास आयोजन',
      headline: 'हर खास मौके का जश्न हमारे साथ मनाएं',
      description:
        "नरोदा में दोस्तों के साथ सरप्राइज़ पार्टी हो या परिवार का खास दिन, Black Bird's Cafe आपकी हर खुशी को यादगार बनाता है।",
      planBtn: 'सेलिब्रेशन के लिए पूछें',
      cards: [
        {
          id: 'birthday',
          index: '01',
          tag: 'खुशियों के पल',
          title: 'बर्थडे पार्टीज़',
          description:
            'पिज़्ज़ा, थिक शेक, मॉकटेल्स और स्वादिष्ट स्नैक्स के साथ परिवार व दोस्तों संग शानदार जन्मदिन मनाएं।',
          detail: 'ग्रुप डाइन-इन · 10:00 AM – 11:00 PM',
        },
        {
          id: 'anniversary',
          index: '02',
          tag: 'यादगार शाम',
          title: 'एनिवर्सरी सेलिब्रेशन्स',
          description:
            'गर्मजोशी भरे कैफ़े माहौल में पास्ता, कॉफ़ी और आत्मीय सेवा के साथ सालगिरह की शाम खास बनाएं।',
          detail: 'टेबल बुकिंग पूछताछ उपलब्ध',
        },
        {
          id: 'all-celebrations',
          index: '03',
          tag: 'हर खास अवसर',
          title: 'सभी प्रकार के सेलिब्रेशन',
          description:
            'फ़ेयरवेल, टीम ट्रीट या फ़ैमिली गेट-टुगेदर — हर छोटे-बड़े जश्न के लिए यहाँ एक स्वागतपूर्ण टेबल तैयार है।',
          detail: 'नरोदा, अहमदाबाद · +91 93166 76958',
        },
      ],
    },
    menu: {
      eyebrow: "फ़ूड कैटेगरी और मेन्यू · Black Bird's Cafe",
      headline: 'सभी नौ कैफ़े कैटेगरी देखें',
      noticeStrong: 'सटीक मेन्यू संरचना:',
      noticeBody:
        "नीचे Black Bird's Cafe की सभी 9 कैटेगरी दी गई हैं। असली मेन्यू फ़ोटो अपलोड करने के बाद सटीक व्यंजन नाम और कीमतें वहीं से जोड़ी जाएंगी (कोई काल्पनिक कीमत नहीं जोड़ी गई है)।",
      categoriesOverviewLabel: 'कैटेगरी चयन',
      slotsStatusNote: 'मेन्यू फ़ोटो अपलोड के लिए तैयार',
      categories: {
        pizza: {
          name: 'Pizza (पिज़्ज़ा)',
          subtitle: 'कैटेगरी 01 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · पिज़्ज़ा सेक्शन",
          items: {
            'pizza-01': {
              title: 'पिज़्ज़ा मेन्यू आइटम्स (मेन्यू फ़ोटो से)',
              description:
                'असली पिज़्ज़ा मेन्यू फ़ोटो अपलोड होने के बाद सटीक नाम और कीमतें यहाँ दिखेंगी।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'pizza-02': {
              title: 'क्लासिक और स्पेशल पिज़्ज़ा स्लॉट',
              description: 'मेन्यू कार्ड के अनुसार अतिरिक्त पिज़्ज़ा विकल्पों के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
        burgers: {
          name: 'Burgers (बर्गर)',
          subtitle: 'कैटेगरी 02 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · बर्गर सेक्शन",
          items: {
            'burgers-01': {
              title: 'बर्गर मेन्यू आइटम्स (मेन्यू फ़ोटो से)',
              description:
                'बर्गर मेन्यू फ़ोटो अपलोड होते ही सही नाम और कीमतें यहाँ जोड़ी जाएंगी।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'burgers-02': {
              title: 'कैफ़े सिग्नेचर बर्गर स्लॉट',
              description: 'आपके असली मेन्यू के अनुसार बर्गर सूची के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
        sandwiches: {
          name: 'Sandwiches (सैंडविच)',
          subtitle: 'कैटेगरी 03 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · सैंडविच सेक्शन",
          items: {
            'sandwiches-01': {
              title: 'सैंडविच मेन्यू आइटम्स (मेन्यू फ़ोटो से)',
              description:
                'मेन्यू फ़ोटो अपलोड होने के बाद ग्रिल्ड व क्लब सैंडविच की सटीक कीमतें यहाँ दिखेंगी।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'sandwiches-02': {
              title: 'ग्रिल्ड और क्लब सैंडविच स्लॉट',
              description: 'असली मेन्यू कार्ड के अनुसार विवरण के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
        'thick-shakes': {
          name: 'Thick Shakes (थिक शेक)',
          subtitle: 'कैटेगरी 04 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · थिक शेक सेक्शन",
          items: {
            'shakes-01': {
              title: 'थिक शेक आइटम्स (मेन्यू फ़ोटो से)',
              description:
                'मेन्यू फ़ोटो अपलोड के बाद सभी थिक शेक फ़्लेवर और कीमतें यहाँ जोड़ी जाएंगी।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'shakes-02': {
              title: 'स्पेशल थिक शेक स्लॉट',
              description: 'बेवरेज मेन्यू के अनुसार अपडेट करने के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
        maggi: {
          name: 'Maggi (मैगी)',
          subtitle: 'कैटेगरी 05 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · मैगी सेक्शन",
          items: {
            'maggi-01': {
              title: 'मैगी वेरायटी (मेन्यू फ़ोटो से)',
              description:
                'मैगी मेन्यू फ़ोटो अपलोड होने के बाद सटीक वेरायटी और कीमतें दिखेंगी।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'maggi-02': {
              title: 'स्पेशल कैफ़े मैगी स्लॉट',
              description: 'मेन्यू कार्ड के अनुसार मैगी आइटम्स के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
        pasta: {
          name: 'Pasta (पास्ता)',
          subtitle: 'कैटेगरी 06 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · पास्ता सेक्शन",
          items: {
            'pasta-01': {
              title: 'पास्ता मेन्यू आइटम्स (मेन्यू फ़ोटो से)',
              description:
                'पास्ता मेन्यू फ़ोटो अपलोड होते ही सही नाम व कीमतें यहाँ प्रदर्शित होंगी।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'pasta-02': {
              title: 'सॉसी और बेक्ड पास्ता स्लॉट',
              description: 'असली मेन्यू से पास्ता विकल्पों को जोड़ने के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
        frankie: {
          name: 'Frankie (फ्रैंकी)',
          subtitle: 'कैटेगरी 07 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · फ्रैंकी सेक्शन",
          items: {
            'frankie-01': {
              title: 'फ्रैंकी मेन्यू आइटम्स (मेन्यू फ़ोटो से)',
              description:
                'फ्रैंकी मेन्यू फ़ोटो अपलोड होने के बाद सटीक रोल व कीमतें यहाँ दिखेंगी।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'frankie-02': {
              title: 'लोडेड फ्रैंकी रोल्स स्लॉट',
              description: 'मेन्यू कार्ड के अनुसार फ्रैंकी विकल्पों के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
        chinese: {
          name: 'Chinese / Fast Food',
          subtitle: 'कैटेगरी 08 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · चाइनीज़ व फ़ास्ट फ़ूड",
          items: {
            'chinese-01': {
              title: 'चाइनीज़ और फ़ास्ट फ़ूड (मेन्यू फ़ोटो से)',
              description:
                'मेन्यू फ़ोटो अपलोड करने के बाद चाइनीज़ व फ़ास्ट फ़ूड की सही कीमतें यहाँ जुड़ेंगी।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'chinese-02': {
              title: 'नूडल्स और स्टार्टर्स स्लॉट',
              description: 'मेन्यू कार्ड के अनुसार सूची प्रदर्शित करने के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
        'coffee-mocktails': {
          name: 'Coffee & Mocktails',
          subtitle: 'कैटेगरी 09 · मेन्यू फ़ोटो प्रतीक्षित',
          imageCaption: "Black Bird's Cafe · कॉफ़ी और मॉकटेल्स",
          items: {
            'coffee-01': {
              title: 'कॉफ़ी और मॉकटेल्स (मेन्यू फ़ोटो से)',
              description:
                'बेवरेज मेन्यू फ़ोटो अपलोड होने के बाद कॉफ़ी व मॉकटेल्स के सही दाम यहाँ दिखेंगे।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'कोई अनुमानित कीमत नहीं',
            },
            'coffee-02': {
              title: 'हॉट कॉफ़ी और मॉकटेल्स स्लॉट',
              description: 'असली मेन्यू के अनुसार पेय सूची के लिए तैयार।',
              priceLabel: '₹ — मेन्यू फ़ोटो',
              note: 'डाइन-इन और टेकअवे',
            },
          },
        },
      },
    },
    gallery: {
      eyebrow: "फ़ोटो गैलरी · Black Bird's Cafe",
      headline: 'कैफ़े माहौल, फ़ूड और सेलिब्रेशन्स',
      subhead:
        "नरोदा में Black Bird's Cafe का असली इंटीरियर, स्वादिष्ट व्यंजन और सेलिब्रेशन डेकोरेशन देखें। फ़ुलस्क्रीन में देखने के लिए किसी भी फ़ोटो पर क्लिक करें।",
      photographsSuffix: 'असली फ़ोटोज़',
      filters: {
        all: 'सभी',
        ambience: 'कैफ़े और माहौल',
        food: 'फ़ूड और पेय',
        celebrations: 'सेलिब्रेशन्स',
      },
      wideHeading: 'मुख्य कैफ़े और डाइनिंग फ़ोटोज़',
      wideCountSuffix: 'फ़ोटोज़',
      squareHeading: 'फ़ूड, इंटीरियर और सेलिब्रेशन गैलरी',
      squareCountSuffix: 'फ़ोटोज़',
      items: {
        'bbc-wide-1': {
          title: "Black Bird's Cafe ब्रिक वॉल और लाउंज",
          caption: "Black Bird's Cafe · नरोदा में सिग्नेचर ब्रिक वॉल और आरामदायक लाउंज सिटिंग",
        },
        'bbc-wide-2': {
          title: 'ब्लैक एंड गोल्ड बर्थडे रिंग सेटअप',
          caption: "Black Bird's Cafe · बर्थडे पार्टी के लिए कस्टम बैलून आर्च और ग्रीनरी सीलिंग",
        },
        'bbc-wide-3': {
          title: 'ओवन-फ़्रेश चीज़ी पिज़्ज़ा',
          caption: "Black Bird's Cafe · गरमागरम और क्रिस्पी गोल्डन-क्रस्ट चीज़ पिज़्ज़ा",
        },
        'bbc-wide-4': {
          title: 'रोज़-पेटल और कैंडललाइट टेबल',
          caption: "Black Bird's Cafe · एनिवर्सरी जश्न के लिए हार्ट-शेप्ड रोज़-पेटल डेकोर",
        },
        'bbc-wide-5': {
          title: 'कैंडललाइट ग्रिल्ड सैंडविच प्लैटर',
          caption: "Black Bird's Cafe · शाम के डिनर और जश्न के लिए क्रिस्पी ग्रिल्ड सैंडविच",
        },
        'bbc-sq-1': {
          title: "Black Bird's Cafe ग्लास एंट्रेंस",
          caption: "Black Bird's Cafe · नरोदा में सिग्नेचर बर्ड लोगो वाला मुख्य प्रवेश द्वार",
        },
        'bbc-sq-2': {
          title: 'ब्रिक वॉल और एडिसन लाइट्स',
          caption: "Black Bird's Cafe · वॉर्म लाइटिंग के साथ आकर्षक ब्रिक फ़ीचर वॉल",
        },
        'bbc-sq-3': {
          title: 'इवनिंग आउटडोर कोर्टयार्ड',
          caption: "Black Bird's Cafe · शाम की रोशनी में आउटडोर लाउंज सिटिंग और ग्लोइंग साइन",
        },
        'bbc-sq-4': {
          title: 'कोज़ी लाउंज और वाइन सीलिंग',
          caption: "Black Bird's Cafe · ग्रीनरी और रोप पार्टीशन के साथ आरामदायक सोफ़ा सिटिंग",
        },
        'bbc-sq-5': {
          title: 'इनडोर सेलिब्रेशन लाउंज',
          caption: "Black Bird's Cafe · ग्रुप और दोस्तों की मुलाक़ात के लिए आरामदायक कोना",
        },
        'bbc-sq-6': {
          title: 'क्रीमी पास्ता और चोको डेज़र्ट',
          caption: "Black Bird's Cafe · कैफ़े टेबल पर ताज़ा पास्ता बाउल और चॉकलेट ट्रीट",
        },
        'bbc-sq-7': {
          title: 'चॉकलेट थिक शेक और गार्लिक ब्रेड',
          caption: "Black Bird's Cafe · रिच चॉकलेट शेक, गार्लिक ब्रेड और ग्रिल्ड सैंडविच",
        },
        'bbc-sq-8': {
          title: 'लोडेड कैफ़े बर्गर और फ़्राइज़',
          caption: "Black Bird's Cafe · क्रिस्पी गोल्डन फ़्राइज़ के साथ सिग्नेचर बर्गर प्लैटर",
        },
        'bbc-sq-9': {
          title: 'स्मोकी अनियन और चीज़ पिज़्ज़ा',
          caption: "Black Bird's Cafe · मेल्टेड चीज़ और प्याज़ टॉपिंग वाला बेक्ड पिज़्ज़ा",
        },
        'bbc-sq-10': {
          title: 'गोल्डन कॉर्न चीज़ सैंडविच',
          caption: "Black Bird's Cafe · डबल-लेयर्ड ग्रिल्ड कॉर्न और चीज़ टोस्ट",
        },
        'bbc-sq-11': {
          title: 'क्लब सैंडविच और सीज़न्ड फ़्राइज़',
          caption: "Black Bird's Cafe · क्रिस्पी टोस्टेड क्लब सैंडविच और थिक-कट फ़्राइज़",
        },
        'bbc-sq-12': {
          title: 'हॉट सिरेमिक कप ब्रू',
          caption: "Black Bird's Cafe · आर्टिसन सिरेमिक कप में ताज़ा गरमागरम कॉफ़ी",
        },
        'bbc-sq-13': {
          title: 'रेड एंड गोल्ड बर्थडे लाउंज',
          caption: "Black Bird's Cafe · कस्टम फ़ॉइल लेटर्स के साथ सिग्नेचर बर्थडे सेटअप",
        },
        'bbc-sq-14': {
          title: 'सिल्वर कैनोपी केक सेलिब्रेशन',
          caption: "Black Bird's Cafe · नियॉन हैप्पी बर्थडे कैनोपी और केक टेबल",
        },
        'bbc-sq-15': {
          title: 'कैंडललाइट रोज़-पेटल वॉकवे',
          caption: "Black Bird's Cafe · ब्लैक और येलो बर्थडे आर्च के साथ गुलाब की पंखुड़ियां",
        },
        'bbc-sq-16': {
          title: 'पेस्टल और गोल्ड बर्थडे आर्च',
          caption: "Black Bird's Cafe · ग्लोइंग नियॉन बर्थडे बैकड्रॉप और लाउंज सिटिंग",
        },
        'bbc-sq-17': {
          title: 'क्रिमसन और ब्लैक पार्टी बूथ',
          caption: "Black Bird's Cafe · बैलून सीलिंग और रोज़-पेटल सेलिब्रेशन बूथ",
        },
        'bbc-sq-18': {
          title: 'रूबी हार्ट बैलून बूथ',
          caption: "Black Bird's Cafe · खास पार्टियों के लिए रेड हार्ट बैलून आर्च",
        },
        'bbc-sq-19': {
          title: 'प्राइवेट सेलिब्रेशन कैनोपी',
          caption: "Black Bird's Cafe · रेड, व्हाइट और ब्लैक बैलून पार्टी सेटअप",
        },
        'bbc-sq-20': {
          title: 'गोल्डन पर्ल इवेंट डेकोर',
          caption: "Black Bird's Cafe · व्हाइट, सिल्वर और गोल्ड बैलून इवेंट स्टाइलिंग",
        },
      },
      closeLightboxAria: 'गैलरी प्रिव्यू बंद करें',
      prevImageAria: 'पिछला फ़्रेम',
      nextImageAria: 'अगला फ़्रेम',
    },
    reviews: {
      eyebrow: 'Google बिज़नेस प्रोफ़ाइल · प्रमाणित रेटिंग',
      headline: '479 मेहमानों द्वारा 4.4 स्टार रेटिंग',
      description:
        "Black Bird's Cafe को Google बिज़नेस प्रोफ़ाइल पर 479 समीक्षाओं में 4.4 स्टार रेटिंग प्राप्त है।",
      ratingOutOf: '/ 5',
      reviewsCountLabel: '479 Google रिव्यूज़',
      viewProfileBtn: 'Google Maps पर देखें',
      sliderLabel: 'प्रमाणित विशेषताएं',
      prevAria: 'पिछला कार्ड',
      nextAria: 'अगला कार्ड',
      highlights: [
        {
          id: 'bbc-rev-1',
          index: '01',
          title: '4.4-स्टार Google रेटिंग',
          category: 'Google बिज़नेस प्रोफ़ाइल',
          summary:
            'नरोदा के ग्राहकों द्वारा 479 Google समीक्षाओं के साथ 4.4 स्टार की विश्वसनीय रेटिंग।',
          verifiedDetail: '4.4 ★ रेटिंग · 479 Google रिव्यूज़',
        },
        {
          id: 'bbc-rev-2',
          index: '02',
          title: 'बर्थडे और एनिवर्सरी वेन्यू',
          category: 'स्पेशल सेलिब्रेशन्स',
          summary:
            'बर्थडे पार्टीज़, एनिवर्सरी सेलिब्रेशन्स और हर प्रकार के समारोहों के लिए नरोदा में प्रसिद्ध।',
          verifiedDetail: 'बर्थडे पार्टीज़ · एनिवर्सरी',
        },
        {
          id: 'bbc-rev-3',
          index: '03',
          title: 'नौ फ़ूड व बेवरेज कैटेगरी',
          category: 'कैफ़े और रेस्टोरेंट मेन्यू',
          summary:
            'पिज़्ज़ा, बर्गर, सैंडविच, थिक शेक, मैगी, पास्ता, फ्रैंकी, चाइनीज़, कॉफ़ी और मॉकटेल्स।',
          verifiedDetail: 'डाइन-इन और टेकअवे',
        },
        {
          id: 'bbc-rev-4',
          index: '04',
          title: 'प्रतिदिन 10 AM – 11 PM खुला',
          category: 'दैनिक सेवा समय',
          summary:
            'सुबह 10:00 से रात 11:00 बजे तक हर दिन लगातार डाइन-इन और टेकअवे सेवा।',
          verifiedDetail: 'हर दिन · 10:00 AM – 11:00 PM',
        },
        {
          id: 'bbc-rev-5',
          index: '05',
          title: 'प्रमुख नरोदा लोकेशन',
          category: 'पर्ल विला एंड प्लाज़ा',
          summary:
            '325, पर्ल विला एंड प्लाज़ा, शेलबी हॉस्पिटल के पास, नरोदा, अहमदाबाद 382350।',
          verifiedDetail: 'शेलबी हॉस्पिटल के पास · नरोदा',
        },
      ],
    },
    faq: {
      eyebrow: "अक्सर पूछे जाने वाले सवाल · Black Bird's Cafe",
      headline: 'आने से पहले उपयोगी जानकारी',
      subhead:
        'खुलने के समय, डाइन-इन और टेकअवे, सेलिब्रेशन बुकिंग, मेन्यू कैटेगरी और पते से जुड़े सटीक जवाब।',
      items: [
        {
          id: 'faq-hours',
          question: "Black Bird's Cafe के खुलने का समय क्या है?",
          answer:
            "Black Bird's Cafe सप्ताह के हर दिन सुबह 10:00 बजे से रात 11:00 बजे तक खुला रहता है।",
        },
        {
          id: 'faq-services',
          question: 'यहाँ कौन-सी डाइनिंग सेवाएं उपलब्ध हैं?',
          answer:
            'हमारे यहाँ सभी व्यंजनों और पेय पदार्थों के लिए डाइन-इन और टेकअवे दोनों सेवाएं उपलब्ध हैं।',
        },
        {
          id: 'faq-celebrations',
          question: 'क्या यहाँ बर्थडे या एनिवर्सरी पार्टी बुक की जा सकती है?',
          answer:
            'हाँ। यहाँ बर्थडे पार्टीज़, एनिवर्सरी सेलिब्रेशन्स और हर प्रकार के जश्न आयोजित किए जाते हैं। बुकिंग के लिए +91 93166 76958 पर कॉल या WhatsApp करें।',
        },
        {
          id: 'faq-menu',
          question: 'यहाँ कौन-सी फ़ूड कैटेगरी उपलब्ध हैं?',
          answer:
            'हमारे मेन्यू में पिज़्ज़ा, बर्गर, सैंडविच, थिक शेक, मैगी, पास्ता, फ्रैंकी, चाइनीज़ / फ़ास्ट फ़ूड, और कॉफ़ी व मॉकटेल्स शामिल हैं।',
        },
        {
          id: 'faq-location',
          question: "अहमदाबाद में Black Bird's Cafe कहाँ स्थित है?",
          answer:
            '325, पर्ल विला एंड प्लाज़ा, शेलबी हॉस्पिटल के पास, नरोदा, अहमदाबाद, गुजरात 382350।',
        },
      ],
    },
    reservation: {
      eyebrow: 'टेबल और सेलिब्रेशन पूछताछ',
      headline: 'अपनी विज़िट या सेलिब्रेशन प्लान करें',
      description:
        "नरोदा में Black Bird's Cafe में टेबल बुकिंग, बर्थडे पार्टी, एनिवर्सरी या ग्रुप गैदरिंग के लिए पूछताछ तैयार करें।",
      hoursTitle: 'खुलने का समय',
      hoursSub: 'हर दिन सुबह 10:00 – रात 11:00 (डाइन-इन और टेकअवे)',
      deskTitle: 'डायरेक्ट कैफ़े डेस्क',
      demoLabel: 'सीधी पुष्टि:',
      demoNote:
        'यह फ़ॉर्म आपके अनुरोध का विवरण तैयार करता है। तुरंत कन्फ़र्मेशन के लिए Call Now या WhatsApp बटन पर क्लिक करें।',
      previewTag: 'अनुरोध सारांश तैयार है',
      previewHeading: 'कन्फ़र्म करने के लिए अनुरोध भेजें',
      previewBody:
        'तैयार विवरण सीधे WhatsApp पर भेजें या +91 93166 76958 पर कॉल करके कन्फ़र्म करें।',
      guestNameLabel: 'मेहमान का नाम',
      phoneLabel: 'फ़ोन नंबर',
      dateTimeLabel: 'तारीख और समय',
      occasionLabel: 'अवसर / संख्या',
      specialRequestLabel: 'विशेष अनुरोध',
      callBtnPrefix: 'कॉल करें',
      whatsappBtn: 'WhatsApp पर भेजें',
      modifyBtn: 'विवरण बदलें',
      formTitle: 'टेबल या इवेंट बुक करें',
      formTag: 'नरोदा, अहमदाबाद',
      nameInputLabel: 'पूरा नाम *',
      namePlaceholder: 'आपका नाम',
      phoneInputLabel: 'मोबाइल नंबर *',
      phonePlaceholder: '+91 93166 76958',
      dateInputLabel: 'तारीख *',
      timeInputLabel: 'समय',
      occasionInputLabel: 'अवसर / मेहमान',
      requestInputLabel: 'सेलिब्रेशन या विशेष नोट (वैकल्पिक)',
      requestPlaceholder: 'बर्थडे सेटअप, एनिवर्सरी टेबल, केक का समय...',
      submitBtn: 'अनुरोध तैयार करें',
      footerHint: 'तुरंत सहायता के लिए +91 93166 76958 पर कॉल करें।',
      occasionOptions: [
        'डाइन-इन · 2 मेहमान',
        'डाइन-इन · 4 मेहमान',
        'बर्थडे पार्टी सेलिब्रेशन',
        'एनिवर्सरी सेलिब्रेशन',
        'ग्रुप गैदरिंग (6+ मेहमान)',
        'टेकअवे ऑर्डर पूछताछ',
      ],
      errors: {
        invalidName: 'कृपया अपना नाम दर्ज करें (कम से कम 2 अक्षर)।',
        invalidPhone: 'कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।',
        invalidDate: 'कृपया अपनी पसंदीदा तारीख चुनें।',
      },
    },
    contact: {
      eyebrow: 'लोकेशन और संपर्क · नरोदा',
      headline: "अहमदाबाद में Black Bird's Cafe पधारें",
      addressLabel: 'पता',
      addressValue:
        '325, पर्ल विला एंड प्लाज़ा, शेलबी हॉस्पिटल के पास, नरोदा, अहमदाबाद, गुजरात 382350।',
      phoneLabel: 'फ़ोन और WhatsApp',
      hoursLabel: 'खुलने का समय',
      hoursValue: 'हर दिन, 10:00 AM – 11:00 PM',
      servicesLabel: 'सेवाएं',
      servicesValue: 'डाइन-इन · टेकअवे · सेलिब्रेशन्स',
      callBtnPrefix: 'कॉल करें',
      directionsBtn: 'दिशा-निर्देश',
      whatsappBtn: 'WhatsApp पूछताछ',
      mapAmenities: 'शेलबी हॉस्पिटल के पास · पर्ल विला एंड प्लाज़ा · नरोदा',
      openMapsBtn: 'Google Maps में खोलें',
    },
    footer: {
      tagline:
        "Black Bird's Cafe — नरोदा, अहमदाबाद में प्रतिदिन डाइन-इन, टेकअवे, बर्थडे पार्टीज़ और एनिवर्सरी सेलिब्रेशन्स के लिए प्रसिद्ध कैफ़े और रेस्टोरेंट।",
      exploreHeading: 'एक्सप्लोर',
      locationHeading: 'लोकेशन और संपर्क',
      mapsBtn: 'Google Maps',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      cityLine: 'नरोदा, अहमदाबाद · प्रतिदिन 10:00 AM – 11:00 PM',
    },
    whatsapp: {
      ariaLabel: "WhatsApp पर Black Bird's Cafe से संपर्क करें",
      hoverLabel: 'WhatsApp पूछताछ',
      greeting:
        "नमस्ते Black Bird's Cafe, मैं नरोदा में टेबल, टेकअवे या सेलिब्रेशन बुकिंग के बारे में जानकारी चाहता हूँ।",
    },
  },
};
