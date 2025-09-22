export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  bedrooms: number;
  bathrooms: number;
  square_feet: number;
  lot_size?: number;
  year_built: number;
  property_type: 'single_family' | 'condo' | 'townhouse' | 'multi_family';
  status: 'for_sale' | 'sold' | 'exclusive';
  images: string[];
  mls_number?: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  image: string;
  average_price: number;
  city: string;
  slug: string;
  created_at: string;
}

export interface Lead {
  id?: string;
  name: string;
  email: string;
  phone: string;
  property_id?: string;
  message: string;
  utm_source?: string;
  created_at?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  published_date: string;
  category: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  image?: string;
  property_address?: string;
  date: string;
  created_at: string;
}