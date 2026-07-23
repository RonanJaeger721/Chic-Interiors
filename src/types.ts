export interface CollectionItem {
  id: string;
  title: string;
  category: 'curtains' | 'blinds' | 'wallpapers' | 'hardware' | 'motorised';
  image: string;
  description: string;
  features: string[];
  priceRange?: string;
  isPopular?: boolean;
  material?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  description: string;
  highlights: string[];
}

export interface ProjectShowcase {
  id: string;
  title: string;
  category: string;
  image: string;
  location: string;
  description: string;
  keyElements: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Living Rooms' | 'Bedrooms' | 'Offices' | 'Curtains' | 'Blinds' | 'Wallpaper';
  image: string;
  description: string;
  location?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  roleOrLocation: string;
  quote: string;
  rating: number;
  projectType: string;
  image?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  location: string;
}

export interface FabricItem {
  id: string;
  name: string;
  brand: string;
  material: 'Linen' | 'Jacquard' | 'Velvet' | 'Sheer Voile' | 'Silk Blend' | 'Textured Weave';
  transparency: 'Sheer (10-30%)' | 'Light Filtering (40-60%)' | 'Dimout (70-85%)' | 'Total Blockout (100%)';
  finish: 'Matte' | 'Subtle Sheen' | 'Textured' | 'Embossed';
  usage: 'Drapery' | 'Upholstery' | 'Wall Covering' | 'Sheers';
  colors: string[];
  image: string;
  description: string;
}

export interface MoodboardItem {
  id: string;
  title: string;
  roomType: string;
  style: string;
  heroImage: string;
  swatchImages: string[];
  tags: string[];
  likes: number;
}

export interface CurtainTypeSpec {
  id: string;
  type: string;
  lightControl: string;
  thermalInsulation: string;
  privacyLevel: string;
  maintenance: string;
  bestSuitedFor: string;
  aestheticScore: number;
  description: string;
  image: string;
}

export interface ConsultationFormData {
  fullName: string;
  phone: string;
  email: string;
  projectType: 'Residential' | 'Commercial' | 'Hospitality' | 'Office' | 'Other';
  location: string;
  budget: string;
  preferredAppointment: string;
  message: string;
}
