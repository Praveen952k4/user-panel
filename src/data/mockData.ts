export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  brand: string;
  category: string;
  videoUrl?: string;
}

export interface VendorOffer {
  id: string;
  title: string;
  description: string;
  type: 'percentage' | 'fixed' | 'bundle' | 'freebie';
  value?: number;
  validTill?: string;
}

export interface Vendor {
  id: string;
  shopName: string;
  activeYears: number;
  brands: string[];
  mrpPrice: number;
  vendorPrice: number;
  discount: number;
  rating: number;
  location: string;
  specialOffers: VendorOffer[];
}

export const mockProducts: Product[] = [
  // Sound Crackers
  {
    id: '1',
    name: 'Thunder King 1000 Wala',
    price: 150,
    image: 'https://images.unsplash.com/photo-1605563453533-19d1b8e9f9b5?w=400&h=400&fit=crop',
    description: 'Premium quality thunder crackers with powerful sound effects',
    brand: 'Pyro King',
    category: 'Sound Crackers',
    videoUrl: 'https://example.com/video1.mp4'
  },
  {
    id: '6',
    name: 'Atom Bomb Special',
    price: 300,
    image: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?w=400&h=400&fit=crop',
    description: 'Premium loud crackers with maximum impact',
    brand: 'Blast Zone',
    category: 'Sound Crackers',
    videoUrl: 'https://example.com/video6.mp4'
  },
  {
    id: '15',
    name: 'Double Sound Crackers',
    price: 180,
    image: 'https://images.unsplash.com/photo-1605563453533-19d1b8e9f9b5?w=400&h=400&fit=crop',
    description: 'Double impact sound crackers for maximum effect',
    brand: 'Thunder Works',
    category: 'Sound Crackers'
  },
  {
    id: '16',
    name: 'Bullet Bomb Classic',
    price: 120,
    image: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?w=400&h=400&fit=crop',
    description: 'Classic bullet shaped sound crackers',
    brand: 'Fire Master',
    category: 'Sound Crackers'
  },

  // Sparklers
  {
    id: '2',
    name: 'Golden Sparklers Pack',
    price: 80,
    image: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=400&h=400&fit=crop',
    description: 'Beautiful golden sparklers for celebrations, pack of 10',
    brand: 'Sparkle Magic',
    category: 'Sparklers',
    videoUrl: 'https://example.com/video2.mp4'
  },
  {
    id: '17',
    name: 'Color Sparklers Deluxe',
    price: 95,
    image: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=400&h=400&fit=crop',
    description: 'Multi-colored sparklers with extended burning time',
    brand: 'Rainbow Spark',
    category: 'Sparklers'
  },
  {
    id: '18',
    name: 'Electric Sparklers',
    price: 110,
    image: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=400&h=400&fit=crop',
    description: 'Electric blue sparklers with crackling effects',
    brand: 'Electric Fire',
    category: 'Sparklers'
  },

  // Rockets
  {
    id: '3',
    name: 'Rocket Bombs Deluxe',
    price: 200,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    description: 'High altitude rockets with colorful bursts',
    brand: 'Sky Fire',
    category: 'Rockets',
    videoUrl: 'https://example.com/video3.mp4'
  },
  {
    id: '19',
    name: 'Whistling Rockets',
    price: 160,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    description: 'Rockets with whistling sound effects',
    brand: 'Whistle Works',
    category: 'Rockets'
  },
  {
    id: '20',
    name: 'Color Burst Rockets',
    price: 250,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    description: 'Rockets with multi-colored burst effects',
    brand: 'Sky Master',
    category: 'Rockets'
  },

  // Fountains
  {
    id: '4',
    name: 'Flower Pot Fountains',
    price: 120,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
    description: 'Colorful fountain crackers with flower-like effects',
    brand: 'Garden Fire',
    category: 'Fountains',
    videoUrl: 'https://example.com/video4.mp4'
  },
  {
    id: '7',
    name: 'Multi-Color Fountain',
    price: 180,
    image: 'https://images.unsplash.com/photo-1574164971135-3e2b1b3a88c3?w=400&h=400&fit=crop',
    description: 'Beautiful multi-colored fountain effects',
    brand: 'Rainbow Fire',
    category: 'Fountains',
    videoUrl: 'https://example.com/video7.mp4'
  },
  {
    id: '21',
    name: 'Gold Fountain Supreme',
    price: 220,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
    description: 'Premium gold fountain with extended duration',
    brand: 'Golden Fire',
    category: 'Fountains'
  },

  // Chakras
  {
    id: '5',
    name: 'Chakra Wheels Supreme',
    price: 90,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
    description: 'Spinning wheel crackers with mesmerizing patterns',
    brand: 'Spin Master',
    category: 'Chakras',
    videoUrl: 'https://example.com/video5.mp4'
  },
  {
    id: '22',
    name: 'Fire Chakra Deluxe',
    price: 110,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
    description: 'Large chakra wheels with fire effects',
    brand: 'Fire Wheel',
    category: 'Chakras'
  },
  {
    id: '23',
    name: 'Multi-Spin Chakra',
    price: 75,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
    description: 'Multiple spinning wheels in one package',
    brand: 'Spin Zone',
    category: 'Chakras'
  },

  // Kids Special
  {
    id: '8',
    name: 'Snake Tablets Giant',
    price: 60,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    description: 'Fun snake-like expanding tablets for kids',
    brand: 'Fun Fire',
    category: 'Kids Special',
    videoUrl: 'https://example.com/video8.mp4'
  },
  {
    id: '24',
    name: 'Pop Pop Crackers',
    price: 40,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    description: 'Safe pop crackers for children',
    brand: 'Kids Joy',
    category: 'Kids Special'
  },
  {
    id: '25',
    name: 'Butterfly Crackers',
    price: 55,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    description: 'Colorful butterfly-shaped crackers for kids',
    brand: 'Nature Fire',
    category: 'Kids Special'
  },

  // Fancy Items
  {
    id: '26',
    name: 'Heart Shape Crackers',
    price: 140,
    image: 'https://images.unsplash.com/photo-1574164971135-3e2b1b3a88c3?w=400&h=400&fit=crop',
    description: 'Heart-shaped crackers perfect for special occasions',
    brand: 'Love Fire',
    category: 'Fancy Items'
  },
  {
    id: '27',
    name: 'Star Burst Fancy',
    price: 170,
    image: 'https://images.unsplash.com/photo-1574164971135-3e2b1b3a88c3?w=400&h=400&fit=crop',
    description: 'Star-shaped crackers with burst effects',
    brand: 'Star Works',
    category: 'Fancy Items'
  },
  {
    id: '28',
    name: 'Flower Shape Deluxe',
    price: 190,
    image: 'https://images.unsplash.com/photo-1574164971135-3e2b1b3a88c3?w=400&h=400&fit=crop',
    description: 'Flower-shaped premium crackers',
    brand: 'Bloom Fire',
    category: 'Fancy Items'
  },

  // Gift Boxes
  {
    id: '29',
    name: 'Diwali Special Gift Box',
    price: 450,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
    description: 'Complete Diwali celebration package with assorted crackers',
    brand: 'Festival Pack',
    category: 'Gift Boxes'
  },
  {
    id: '30',
    name: 'Family Fun Gift Box',
    price: 320,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
    description: 'Family-friendly crackers collection',
    brand: 'Family Fire',
    category: 'Gift Boxes'
  },
  {
    id: '31',
    name: 'Premium Celebration Box',
    price: 580,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
    description: 'Premium collection of high-quality crackers',
    brand: 'Elite Fire',
    category: 'Gift Boxes'
  }
];

export const mockVendors: Vendor[] = [
  {
    id: '1',
    shopName: 'Diwali Crackers Corner',
    activeYears: 15,
    brands: ['Pyro King', 'Sparkle Magic', 'Sky Fire'],
    mrpPrice: 1500,
    vendorPrice: 1200,
    discount: 20,
    rating: 4.8,
    location: 'Sivakasi',
    specialOffers: [
      {
        id: 'offer1',
        title: 'Buy 2 Get 1 Free',
        description: 'On all Sparkler packs',
        type: 'bundle'
      },
      {
        id: 'offer2', 
        title: 'Festival Special',
        description: 'Extra 5% off on orders above ₹2000',
        type: 'percentage',
        value: 5
      }
    ]
  },
  {
    id: '2',
    shopName: 'Festival Fire Works',
    activeYears: 12,
    brands: ['Garden Fire', 'Spin Master', 'Blast Zone'],
    mrpPrice: 1500,
    vendorPrice: 1100,
    discount: 27,
    rating: 4.6,
    location: 'Chennai',
    specialOffers: [
      {
        id: 'offer3',
        title: 'Free Home Delivery',
        description: 'On orders above ₹1500',
        type: 'freebie'
      },
      {
        id: 'offer4',
        title: 'Fountain Special',
        description: '₹50 off on Fountain crackers',
        type: 'fixed',
        value: 50
      }
    ]
  },
  {
    id: '3',
    shopName: 'Royal Crackers Palace',
    activeYears: 20,
    brands: ['Rainbow Fire', 'Fun Fire', 'Pyro King'],
    mrpPrice: 1500,
    vendorPrice: 1250,
    discount: 17,
    rating: 4.9,
    location: 'Coimbatore',
    specialOffers: [
      {
        id: 'offer5',
        title: 'Premium Gift Wrapping',
        description: 'Free for orders above ₹3000',
        type: 'freebie'
      },
      {
        id: 'offer6',
        title: 'Loyalty Bonus',
        description: 'Extra 10% off for repeat customers',
        type: 'percentage',
        value: 10
      }
    ]
  },
  {
    id: '4',
    shopName: 'Thunder Crackers Hub',
    activeYears: 8,
    brands: ['Sky Fire', 'Blast Zone', 'Sparkle Magic'],
    mrpPrice: 1500,
    vendorPrice: 1050,
    discount: 30,
    rating: 4.5,
    location: 'Madurai',
    specialOffers: [
      {
        id: 'offer7',
        title: 'Thunder Combo',
        description: 'Buy 3 Sound Crackers, Get 1 Free',
        type: 'bundle'
      },
      {
        id: 'offer8',
        title: 'Weekend Special',
        description: 'Additional 15% off on weekends',
        type: 'percentage',
        value: 15,
        validTill: '2024-11-30'
      }
    ]
  },
  {
    id: '5',
    shopName: 'Celebration Fireworks',
    activeYears: 18,
    brands: ['Garden Fire', 'Rainbow Fire', 'Pyro King'],
    mrpPrice: 1500,
    vendorPrice: 1300,
    discount: 13,
    rating: 4.7,
    location: 'Salem',
    specialOffers: [
      {
        id: 'offer9',
        title: 'Family Pack Discount',
        description: '₹100 off on Family Gift Boxes',
        type: 'fixed',
        value: 100
      },
      {
        id: 'offer10',
        title: 'Festival Rush',
        description: 'Express delivery in 2 hours',
        type: 'freebie'
      }
    ]
  }
];

export const districts = [
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Tirunelveli',
  'Thoothukudi',
  'Dindigul',
  'Thanjavur',
  'Vellore',
  'Erode',
  'Tiruppur',
  'Kanchipuram',
  'Cuddalore',
  'Sivakasi'
];
