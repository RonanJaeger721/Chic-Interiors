import {
  CollectionItem,
  ServiceItem,
  ProjectShowcase,
  GalleryItem,
  Testimonial,
  BeforeAfterItem,
  FabricItem,
  MoodboardItem,
  CurtainTypeSpec
} from '../types';

export const BUSINESS_INFO = {
  name: 'Chic Interiors',
  tagline: 'Luxury Curtains • Blinds • Wallpapers • Motorised Systems • Interior Styling',
  phone: '+263 77 382 4395',
  phoneClean: '+263773824395',
  whatsappNumber: '263773824395',
  email: 'info@chicinteriors.co.zw',
  address: 'Plot 14 Borrowdale Road, Borrowdale, Harare, Zimbabwe',
  hours: 'Mon - Fri: 8:00 AM - 5:00 PM | Sat: 9:00 AM - 1:00 PM',
  instagram: '@chicinteriors_zw',
  facebook: 'Chic Interiors Zimbabwe',
  description: 'Comfort and lifestyle curated through premium curtains, blinds, wallpapers, imported fabrics, motorised curtain systems, rods, tracks and complete interior solutions.'
};

export const FEATURED_COLLECTIONS: CollectionItem[] = [
  {
    id: 'col-1',
    title: 'Luxury Wave Curtains',
    category: 'curtains',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    description: 'Sleek S-Fold wave ripple curtains featuring imported European linen and Hertex fabrics with uniform architectural folds.',
    features: ['Precision S-Fold Tracking', 'Imported Hertex & Stoff Linen', 'Custom Floor-to-Ceiling Drop', 'Anti-UV & Anti-Fade Treatment'],
    priceRange: 'Bespoke Quote',
    isPopular: true,
    material: 'Linen & Sheer Voile'
  },
  {
    id: 'col-2',
    title: '70%-90% Blockout Curtains',
    category: 'curtains',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=85',
    description: 'Thermal-insulated triple-weave blockout fabrics that eliminate light spill, reduce room temperatures, and preserve acoustic serenity.',
    features: ['Up to 95% Sunblock', 'Thermal Insulation', 'Noise Dampening', 'Rich Velvet & Natural Weaves'],
    priceRange: 'Custom Measurement',
    isPopular: true,
    material: 'Triple-Weave Heavy Velvet/Poly'
  },
  {
    id: 'col-3',
    title: 'Linen & Sheer Voiles',
    category: 'curtains',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=85',
    description: 'Ethereal light-filtering voiles and slub linen drapes that soften natural sunlight while preserving privacy.',
    features: ['Light Diffusing', 'Organic Texture', 'Weighted Hem Rails', 'Custom Pleat Styles'],
    priceRange: 'Premier Range',
    isPopular: false,
    material: 'Organic Belgian Linen & Silk Sheers'
  },
  {
    id: 'col-4',
    title: 'Jacquard Drapes Collection',
    category: 'curtains',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
    description: 'Intricately woven damasks and geometric jacquards providing timeless elegance and opulent weight.',
    features: ['High-Density Weave', 'Metallic Accents', 'Luxury Lined Backing', 'Bespoke Heading Styles'],
    priceRange: 'Luxury Grade',
    isPopular: false,
    material: 'Intricate Jacquard'
  },
  {
    id: 'col-5',
    title: 'Motorised Wave Curtains',
    category: 'motorised',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    description: 'Whisper-quiet automated curtain tracks integrated with smartphone control, voice assistant, and wall keypads.',
    features: ['Somfy Ultra-Quiet Motors', 'Smart Home Integration', 'App & Remote Control', 'Touch-Motion Manual Override'],
    priceRange: 'Bespoke Automation',
    isPopular: true,
    material: 'Automated Track System'
  },
  {
    id: 'col-6',
    title: 'Architectural Roller Blinds',
    category: 'blinds',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=85',
    description: 'Minimalist sunscreen, translucent, and total blockout roller blinds engineered for modern executive spaces.',
    features: ['1%, 3%, 5% Sunscreen Openness', 'Stainless Steel Chain / Motorised', 'Moisture Resistant', 'Seamless cassette covers'],
    priceRange: 'Per SQM Custom',
    isPopular: true,
    material: 'High-Tech Fiberglass & Poly'
  },
  {
    id: 'col-7',
    title: 'Precision Venetian Blinds',
    category: 'blinds',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=85',
    description: 'Natural basswood, faux wood, and brushed aluminum Venetian slats offering infinite light tilt control.',
    features: ['50mm Hardwood Slats', 'UV Resistant Lacquer', 'Woven Cloth Tape Options', 'High-Humidity Resistant'],
    priceRange: 'Bespoke Fit',
    isPopular: false,
    material: 'Basswood & Aluminium'
  },
  {
    id: 'col-8',
    title: 'Bespoke Wallpaper Collection',
    category: 'wallpapers',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=85',
    description: 'Imported textured vinyls, metallic foil murals, 3D embossed weaves, and organic grasscloth wall coverings.',
    features: ['Scruff & Stain Resistant', 'Seamless Murals', 'Non-Woven Breathable Base', 'Professional Seamless Paste'],
    priceRange: 'Per Roll / Mural',
    isPopular: true,
    material: 'Textured Vinyl & Grasscloth'
  },
  {
    id: 'col-9',
    title: 'Wave Tracks & Brass Rods',
    category: 'hardware',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=85',
    description: 'Heavy-duty extruded aluminum wave tracks, brushed brass finials, matte black rods, and hidden ceiling recesses.',
    features: ['Ceiling Flush Recessed Tracks', 'Brushed Brass & Matte Black', 'Glide Wheels for Heavy Drapes', 'Corner Bend Custom Bending'],
    priceRange: 'Per Meter',
    isPopular: false,
    material: 'Solid Brass & Anodized Aluminium'
  },
  {
    id: 'col-10',
    title: 'Ready To Hang Premier Curtains',
    category: 'curtains',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
    description: 'Pre-tailored standard drop luxury curtains crafted from high-grade blockout and linen blends for rapid transformation.',
    features: ['3m Standard Main Drops', 'Eyelet & Tape Headings', 'Pre-Weighted Hems', 'Quick Dispatch'],
    priceRange: '$25 - $40 / Panel',
    isPopular: true,
    material: 'Polyester Linen Blend'
  },
  {
    id: 'col-11',
    title: 'Natural Tone Sheer & Blockout Combos',
    category: 'curtains',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    description: 'Double track pairing of sheer voiles for daytime glow with heavy blockouts for night time intimacy.',
    features: ['Dual Track System', 'Balanced Light Spectrum', 'Acoustic Absorption', 'Custom Warm Neutrals'],
    priceRange: 'Bespoke Pair',
    isPopular: true,
    material: 'Double Track Layering'
  },
  {
    id: 'col-12',
    title: 'Commercial & Executive Blinds',
    category: 'blinds',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    description: 'Fire-retardant motorized blinds and blackout solutions custom engineered for boardrooms, hotels, and embassies.',
    features: ['B1 Fire Safety Rated', 'Centralized Automation', 'Glare Reduction', 'Heavy Duty Durability'],
    priceRange: 'Project Contract',
    isPopular: false,
    material: 'Commercial Flame-Retardant Poly'
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Bespoke Consultation',
    iconName: 'Compass',
    description: 'In-person or virtual design consultation where we evaluate architecture, lighting, window dimensions, and lifestyle requirements.',
    highlights: ['On-site Fabric Swatch Sampling', 'Color & Texture Harmonies', 'Acoustic & Thermal Advice', '3D Layout Suggestions']
  },
  {
    id: 'srv-2',
    title: 'Precision Measurements',
    iconName: 'Ruler',
    description: 'Laser-guided precision site measurement ensuring exact floor drops, return depth calculations, and recess track alignment.',
    highlights: ['Zero-Tolerance Margin', 'Laser Distance Scanning', 'Structural Beam Check', 'Clear Return Allowance']
  },
  {
    id: 'srv-3',
    title: 'Complete Interior Styling',
    iconName: 'Sparkles',
    description: 'Holistic interior curation pairing window treatments with wallpapers, accent cushions, rugs, and architectural hardware.',
    highlights: ['Curated Mood Boards', 'Custom Soft Furnishings', 'Color Palette Harmony', 'Furniture Placement']
  },
  {
    id: 'srv-4',
    title: 'Master Curtain Tailoring & Fitting',
    iconName: 'Scissors',
    description: 'Handcrafted precision tailoring by experienced master artisans, with weighted hems, blind stitching, and double linings.',
    highlights: ['Hand-finished Pleats', 'Interlined Temperature Shield', 'Weighted Corner Slugs', 'Invisible Stitches']
  },
  {
    id: 'srv-5',
    title: 'Motorised Curtain Systems',
    iconName: 'Cpu',
    description: 'Integration of Somfy and Tuya motorized tracks with smartphone control, sunrise scheduling, and voice command compatibility.',
    highlights: ['Somfy Motor Certified', 'Google Home & Alexa Ready', 'Solar Sensor Auto-close', 'Whisper-Quiet 30dB']
  },
  {
    id: 'srv-6',
    title: 'Precision Blind Installation',
    iconName: 'SlidersHorizontal',
    description: 'Expert installation of roller, Venetian, vertical, and panel blinds flush with architectural window frames.',
    highlights: ['Child-Safe Tensioners', 'Cassette Valance Covers', 'Zero Light Leak Edges', 'Smooth Pull Mechanisms']
  },
  {
    id: 'srv-7',
    title: 'Wallpaper Installation',
    iconName: 'Layers',
    description: 'Flawless wallpaper paste-up using non-toxic imported adhesive, handling tricky patterns, 3D textures, and metallic murals.',
    highlights: ['Seamless Pattern Matching', 'Bubble-Free Surface Guarantee', 'Wall Primer Preparation', 'Mural Precision Align']
  },
  {
    id: 'srv-8',
    title: 'Track & Rod Fitting',
    iconName: 'Hammer',
    description: 'Heavy-duty ceiling mount and wall bracket fixing into concrete, drywall, timber, and steel architectural headers.',
    highlights: ['Recessed Ceiling Channels', 'Heavy Drapery Anchors', 'Custom Track Bending', 'Solid Brass Fixtures']
  },
  {
    id: 'srv-9',
    title: 'Residential Interior Projects',
    iconName: 'Home',
    description: 'Turnkey luxury window and wall styling for private residences, luxury villas, penthouses, and suburban estates in Harare.',
    highlights: ['Whole-Home Cohesive Theme', 'Phased Room Upgrades', 'VIP Client Discretion', 'Post-Fit Clean']
  },
  {
    id: 'srv-10',
    title: 'Commercial Interior Solutions',
    iconName: 'Building2',
    description: 'Contract window treatments and commercial wallpaper for corporate headquarters, boutique hotels, embassies, and restaurants.',
    highlights: ['Commercial Fire Standards', 'Bulk Order Turnaround', 'Acoustic Baffle Options', 'Maintenance Service Agreements']
  }
];

export const PROJECT_SHOWCASES: ProjectShowcase[] = [
  {
    id: 'proj-1',
    title: 'Modern Living Room Estate',
    category: 'Residential Villa',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    location: 'Borrowdale Brooke, Harare',
    description: 'Floor-to-ceiling double wave tracks featuring sheer Belgian voiles layered over 90% slate blockouts in an expansive double-volume living area.',
    keyElements: ['Double Wave Track', 'Imported Hertex Sheers', 'Automated Somfy Motors', 'Matching Throw Pillows']
  },
  {
    id: 'proj-2',
    title: 'Luxury Master Bedroom Suite',
    category: 'Master Bedroom',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85',
    location: 'Highlands, Harare',
    description: 'Intricate floral textured wallpaper backdrop paired with heavy grey triple-weave velvet blockout drapes for absolute night darkness and insulation.',
    keyElements: ['Embossed Vinyl Wallpaper', 'Heavy Velvet Blockout', 'Recessed Ceiling Track', 'Brass Tie-backs']
  },
  {
    id: 'proj-3',
    title: 'Executive Boardroom & Suites',
    category: 'Corporate Office',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    location: 'Avondale Commercial Park',
    description: '3% sunscreen charcoal motorized roller blinds delivering glare-free laptop visibility while keeping natural light and garden views.',
    keyElements: ['3% Openness Screen Blinds', 'Central Remote Keypad', 'Anti-Glare Coating', 'Custom Cassettes']
  },
  {
    id: 'proj-4',
    title: 'Boutique Hotel & Diplomatic Residence',
    category: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    location: 'Mount Pleasant, Harare',
    description: 'Bespoke champagne silk-blend pinch pleat drapes accompanied by custom textured grasscloth wallcoverings across 14 VIP suites.',
    keyElements: ['Fire Retardant Fabrics', 'Pinch Pleat Master Stitching', 'Grasscloth Wallpaper', 'Acoustic Lining']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Double Height Floor-to-Ceiling Wave Curtains',
    category: 'Living Rooms',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    description: 'Double height wave curtains in warm greige, bringing architectural verticality and acoustic softness.',
    location: 'Borrowdale, Harare'
  },
  {
    id: 'gal-2',
    title: 'Velvet Blockout Drapes in Master Suite',
    category: 'Bedrooms',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85',
    description: 'Plush charcoal velvet blockout curtains paired with subtle brushed brass curtain hardware.',
    location: 'Highlands, Harare'
  },
  {
    id: 'gal-3',
    title: 'Architectural Sunscreen Roller Blinds',
    category: 'Offices',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    description: 'Motorized roller blinds offering crisp lines and high thermal protection for open-plan offices.',
    location: 'Avondale, Harare'
  },
  {
    id: 'gal-4',
    title: 'Ethereal White Sheer Linen Drapes',
    category: 'Curtains',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=85',
    description: 'Translucent white linen sheer curtains gracefully pooling on light oak timber flooring.',
    location: 'Ballantyne Park, Harare'
  },
  {
    id: 'gal-5',
    title: '50mm Hardwood Basswood Venetian Blinds',
    category: 'Blinds',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=85',
    description: 'Warm walnut stained timber Venetian blinds providing precise directional light control.',
    location: 'Glen Lorne, Harare'
  },
  {
    id: 'gal-6',
    title: '3D Embossed Metallic Leaf Wallpaper',
    category: 'Wallpaper',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=85',
    description: 'Opulent bronze and emerald metallic leaf wallpaper creating a dramatic focal dining wall.',
    location: 'Alexandra Park, Harare'
  },
  {
    id: 'gal-7',
    title: 'Motorised Smart Wave Track System',
    category: 'Living Rooms',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    description: 'Seamless ceiling-recessed motorized wave curtain track gliding effortlessly via voice command.',
    location: 'Umwinsidale, Harare'
  },
  {
    id: 'gal-8',
    title: 'Soft Blush Pink Sheers & Blockout Set',
    category: 'Bedrooms',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=85',
    description: 'Delicate blush pink voiles teamed with total blockout backing in a serene nursery suite.',
    location: 'Greendale, Harare'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Tendai & Michelle M.',
    roleOrLocation: 'Private Estate Owner, Borrowdale Brooke',
    quote: 'Chic Interiors transformed our entire home. The wave curtains hang with absolute perfection, and the motorised tracks integrated seamlessly with our smart home setup. Exceptional craftsmanship.',
    rating: 5,
    projectType: 'Full House Curtains & Wallpapers'
  },
  {
    id: 'test-2',
    clientName: 'Dr. Farai K.',
    roleOrLocation: 'Consultant, Highland Park',
    quote: 'From the initial measurement to the final steamer touch-up, their attention to detail is world-class. The 90% blockout curtains in our bedrooms give us the peaceful sleep we needed.',
    rating: 5,
    projectType: 'Master Suite Blockout Curtains'
  },
  {
    id: 'test-3',
    clientName: 'Samantha R.',
    roleOrLocation: 'Interior Architect, Avondale',
    quote: 'As an interior architect, I am extremely particular about fabric weight and drop ratios. Chic Interiors is my go-to partner in Zimbabwe for imported Hertex fabrics and flawless wallpaper installs.',
    rating: 5,
    projectType: 'Commercial & Executive Project'
  }
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'ba-1',
    title: 'Living Room Transformation with S-Fold Wave Curtains',
    category: 'Curtains & Wave Track',
    description: 'Replacing outdated short curtains with continuous floor-to-ceiling wave sheers and hidden ceiling recessed blockouts.',
    beforeImage: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1000&q=80',
    afterImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    location: 'Borrowdale, Harare'
  },
  {
    id: 'ba-2',
    title: 'Dining Room Accent Wall Transformation',
    category: 'Wallpaper Installation',
    description: 'Converting plain white painted drywall into a rich, textured metallic grasscloth feature wall.',
    beforeImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    afterImage: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=80',
    location: 'Mount Pleasant, Harare'
  },
  {
    id: 'ba-3',
    title: 'Kitchen & Bay Window Upgrade',
    category: 'Precision Roller Blinds',
    description: 'Swapping discolored fabric blinds for modern cassette-encased moisture-proof architectural sunscreen blinds.',
    beforeImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80',
    afterImage: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80',
    location: 'Highlands, Harare'
  }
];

export const FABRICS_CATALOGUE: FabricItem[] = [
  {
    id: 'fab-1',
    name: 'Hertex Luxe Linen Voile',
    brand: 'Hertex Fabrics (Imported)',
    material: 'Linen',
    transparency: 'Sheer (10-30%)',
    finish: 'Matte',
    usage: 'Sheers',
    colors: ['Warm Ivory', 'Soft Oatmeal', 'Crisp White', 'Pewter Grey'],
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
    description: 'Semi-sheer linen slub weave with natural slub texture, ideal for light diffusing wave curtains.'
  },
  {
    id: 'fab-2',
    name: 'Stoff Royal Triple-Weave Velvet',
    brand: 'Stoff International',
    material: 'Velvet',
    transparency: 'Total Blockout (100%)',
    finish: 'Subtle Sheen',
    usage: 'Drapery',
    colors: ['Midnight Slate', 'Emerald Green', 'Champagne Gold', 'Deep Bronze'],
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80',
    description: 'Heavyweight thermal velvet with 100% light blockout and superior room insulation.'
  },
  {
    id: 'fab-3',
    name: 'Bespoke Textured Damask Jacquard',
    brand: 'European Heritage Range',
    material: 'Jacquard',
    transparency: 'Dimout (70-85%)',
    finish: 'Embossed',
    usage: 'Drapery',
    colors: ['Pearl Beige', 'Anthracite', 'Navy Blue', 'Taupe'],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    description: 'Classic ornamental jacquard with raised tactile relief, perfect for executive lounges.'
  },
  {
    id: 'fab-4',
    name: 'Belgian Organic Slub Linen',
    brand: 'Belgian Mill Imports',
    material: 'Linen',
    transparency: 'Light Filtering (40-60%)',
    finish: 'Textured',
    usage: 'Drapery',
    colors: ['Natural Unbleached', 'Sandstone', 'Dusty Rose', 'Sage Green'],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    description: 'Eco-friendly 100% flax linen offering relaxed drape elegance and breathability.'
  }
];

export const MOODBOARD_COLLECTION: MoodboardItem[] = [
  {
    id: 'mb-1',
    title: 'Serene Scandinavian Sanctuary',
    roomType: 'Living & Lounge',
    style: 'Minimalist Luxe',
    heroImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    swatchImages: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=400&q=80'
    ],
    tags: ['Linen Sheers', 'Oak Wood', 'Warm Greige', 'Wave Track'],
    likes: 142
  },
  {
    id: 'mb-2',
    title: 'Executive Midnight & Gold Suite',
    roomType: 'Master Suite / Office',
    style: 'Contemporary Luxury',
    heroImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80',
    swatchImages: [
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80'
    ],
    tags: ['Charcoal Velvet', 'Brushed Brass', 'Somfy Automation', 'Grasscloth'],
    likes: 189
  }
];

export const CURTAIN_COMPARISON_SPECS: CurtainTypeSpec[] = [
  {
    id: 'comp-1',
    type: 'Wave / S-Fold Curtains',
    lightControl: 'Variable (Depends on Sheer or Blockout layer)',
    thermalInsulation: 'High (when paired with double lining)',
    privacyLevel: 'High Daytime / Total Night Privacy',
    maintenance: 'Professional Dry Clean',
    bestSuitedFor: 'Floor-to-ceiling modern living rooms, double-height voids',
    aestheticScore: 9.8,
    description: 'Continuous smooth S-shaped ripples created by special runner spacing on ceiling tracks.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'comp-2',
    type: '90%-100% Thermal Blockout',
    lightControl: '100% Light Elimination',
    thermalInsulation: 'Maximum Thermal Shield (Blocks 70% heat transfer)',
    privacyLevel: '100% Total Privacy',
    maintenance: 'Spot Clean & Gentle Steam',
    bestSuitedFor: 'Master bedrooms, home theatres, nursery rooms, guest suites',
    aestheticScore: 9.5,
    description: 'Heavy duty lined drapery preventing all light bleed and dampening outdoor sound.',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'comp-3',
    type: 'Linen Sheers & Voiles',
    lightControl: 'Soft Diffused Daylight Filters',
    thermalInsulation: 'Moderate Sun Protection',
    privacyLevel: 'Daytime Privacy (Translucent look)',
    maintenance: 'Hand Wash / Gentle Machine Cycle',
    bestSuitedFor: 'Sunrooms, dining rooms, formal lounges needing soft ambient light',
    aestheticScore: 9.7,
    description: 'Lightweight slub weave voiles creating an ethereal breeze and welcoming glow.',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'comp-4',
    type: 'Motorised Automated Systems',
    lightControl: 'Automated Schedule & Remote Sensor Control',
    thermalInsulation: 'Auto-adjusts based on solar sensors',
    privacyLevel: 'Programmable Auto Privacy',
    maintenance: 'Low - Sealed Long-Life Lithium Battery / Hardwired',
    bestSuitedFor: 'High windows, smart homes, luxury villas, master suites',
    aestheticScore: 9.9,
    description: 'Automated tracks controlled by remote, smartphone app, or smart voice assistants.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80'
  }
];
